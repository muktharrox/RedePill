"""Organiza a exportação do grupo: só mensagens dos outros participantes.
Uso: python organizar.py <pasta_whatsup>
Lê  <pasta>/extraido/chat.txt  e, se existir,  <pasta>/midia/{imagens,audios}
Gera <pasta>/README.md, mensagens_dos_outros.md, links_compartilhados.md
"""
import os
import re
import sys
from collections import Counter, defaultdict
from datetime import datetime

BASE = os.path.abspath(sys.argv[1])
SRC = os.path.join(BASE, "extraido", "chat.txt")
MIDIA = os.path.join(BASE, "midia")
EU = "Você"
NOMES = {"+55 48 9942-9691": "Renato Curia"}
MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
         "agosto", "setembro", "outubro", "novembro", "dezembro"]
DIAS = ["segunda-feira", "terça-feira", "quarta-feira", "quinta-feira",
        "sexta-feira", "sábado", "domingo"]

LINHA = re.compile(r"^\[(\d{1,2})/(\d{1,2})/(\d{2}), (\d{1,2}):(\d{2}):(\d{2}) (AM|PM)\] (.*)$")
URL = re.compile(r"https?://\S+")


def ler():
    msgs = []
    with open(SRC, encoding="utf-8") as f:
        for bruta in f:
            linha = bruta.rstrip("\n")
            m = LINHA.match(linha)
            if not m:
                if msgs:
                    msgs[-1]["texto"] += "\n" + linha
                continue
            mes, dia, ano, h, mi, s, ampm, resto = m.groups()
            h = int(h) % 12 + (12 if ampm == "PM" else 0)
            dt = datetime(2000 + int(ano), int(mes), int(dia), h, int(mi), int(s))
            if resto.startswith("- "):
                msgs.append({"dt": dt, "autor": None, "texto": resto[2:]})
                continue
            autor, sep, texto = resto.partition(": ")
            if not sep:
                autor, texto = resto.rstrip(":"), ""
            msgs.append({"dt": dt, "autor": NOMES.get(autor, autor), "texto": texto})
    return msgs


def arquivos_midia():
    """Devolve {tipo: [(datetime, caminho_relativo)]} a partir dos nomes NN_AAAA-MM-DD_HHhMMmSS_Autor.ext"""
    achados = {"imagem": [], "audio": []}
    pad = re.compile(r"^\d+_(\d{4})-(\d{2})-(\d{2})_(\d{2})h(\d{2})m(\d{2})_")
    for tipo, pasta in (("imagem", "imagens"), ("audio", "audios")):
        d = os.path.join(MIDIA, pasta)
        if not os.path.isdir(d):
            continue
        for nome in sorted(os.listdir(d)):
            m = pad.match(nome)
            if m:
                dt = datetime(*map(int, m.groups()))
                achados[tipo].append([dt, f"midia/{pasta}/{nome}", False])
    return achados


def casar(midias, tipo, dt):
    melhor = None
    for item in midias[tipo]:
        if item[2]:
            continue
        dif = abs((item[0] - dt).total_seconds())
        if dif <= 3 and (melhor is None or dif < melhor[0]):
            melhor = (dif, item)
    if melhor:
        melhor[1][2] = True
        return melhor[1][1]
    return None


def vcard(texto):
    nome = re.search(r"^FN:(.*)$", texto, re.M)
    tel = re.search(r"TEL[^:]*:(.*)$", texto, re.M)
    return f"**Contato compartilhado:** {nome.group(1).strip() if nome else '?'} — {tel.group(1).strip() if tel else '?'}"


def formatar(msg, midias, pendentes):
    t = msg["texto"]
    enc = ""
    if t.startswith("[Encaminhada] "):
        enc = "_(encaminhada)_ "
        t = t[len("[Encaminhada] "):]
    if t.startswith("<imagem ocultada>"):
        legenda = t[len("<imagem ocultada>"):].strip()
        arq = casar(midias, "imagem", msg["dt"])
        if arq:
            corpo = f"![imagem]({arq})\n\n  Arquivo: [{os.path.basename(arq)}]({arq})"
        else:
            corpo = "[imagem: arquivo ainda não baixado]"
            pendentes["imagem"] += 1
        return enc + corpo + (f"\n\n  Legenda: {legenda}" if legenda else "")
    if t.startswith("<mensagem de voz omitida>"):
        arq = casar(midias, "audio", msg["dt"])
        if arq:
            return enc + f"🎤 Áudio: [{os.path.basename(arq)}]({arq})"
        pendentes["audio"] += 1
        return enc + "🎤 [áudio: arquivo ainda não baixado]"
    if t.startswith("<documento omitido>"):
        nome = t[len("<documento omitido>"):].strip()
        return enc + f"📄 Documento: `{nome}` (material do próprio Helio reenviado ao grupo; não baixado)"
    if t.startswith("<vídeo omitido>"):
        return enc + "🎬 Vídeo (vídeo do próprio Helio reenviado ao grupo; não baixado)"
    if t.startswith("<Mensagem de album>"):
        return enc + "_(álbum: as imagens vêm nas mensagens seguintes)_"
    if t.startswith("Contato: BEGIN:VCARD"):
        return enc + vcard(t)
    if t == "Mensagem apagada":
        return "_(mensagem apagada pelo autor)_"
    return enc + t.replace("\n", "  \n  ")


def main():
    msgs = ler()
    outros = [m for m in msgs if m["autor"] and m["autor"] != EU]
    midias = arquivos_midia()
    pendentes = Counter()
    por_autor = Counter(m["autor"] for m in outros)
    inicio = next((m["dt"] for m in msgs if m["autor"] is None and "adicionou Você" in m["texto"]), msgs[0]["dt"])

    # 1) mensagens em ordem cronológica
    linhas = [
        "# Nimbus + Renato - Iniciativas: mensagens dos outros participantes",
        "",
        f"Período: {inicio:%d/%m/%Y %H:%M} a {outros[-1]['dt']:%d/%m/%Y %H:%M}. "
        f"Total: {len(outros)} mensagens. As mensagens do Helio não estão neste arquivo.",
        "",
    ]
    dia_atual = None
    for m in outros:
        d = m["dt"].date()
        if d != dia_atual:
            dia_atual = d
            linhas += ["---", "", f"## {d.day} de {MESES[d.month - 1]} de {d.year} ({DIAS[d.weekday()]})", ""]
        linhas += [f"**[{m['dt']:%H:%M}] {m['autor']}:** {formatar(m, midias, pendentes)}", ""]
    with open(os.path.join(BASE, "mensagens_dos_outros.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(linhas))

    # 2) links compartilhados, com o comentário que veio junto ou logo depois
    links = ["# Links compartilhados pelos outros participantes", ""]
    total_links = 0
    por_dia = defaultdict(list)
    for i, m in enumerate(outros):
        for u in URL.findall(m["texto"]):
            total_links += 1
            comentario = URL.sub("", m["texto"]).replace("[Encaminhada]", "").strip()
            if not comentario and i + 1 < len(outros):
                prox = outros[i + 1]
                perto = (prox["dt"] - m["dt"]).total_seconds() <= 180
                if perto and prox["autor"] == m["autor"] and not URL.search(prox["texto"]) and not prox["texto"].startswith("<"):
                    comentario = prox["texto"]
            dominio = re.sub(r"^https?://(www\.)?", "", u).split("/")[0]
            por_dia[m["dt"].date()].append((m, u, dominio, comentario.replace("\n", " ")))
    for d in sorted(por_dia):
        links += [f"## {d.day} de {MESES[d.month - 1]} de {d.year}", ""]
        for m, u, dominio, comentario in por_dia[d]:
            links.append(f"- **{m['dt']:%H:%M} {m['autor']}** — [{dominio}]({u})" + (f"\n  - Comentário: {comentario}" if comentario else ""))
        links.append("")
    links.insert(2, f"Total: {total_links} links.\n")
    with open(os.path.join(BASE, "links_compartilhados.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(links))

    n_img = sum(1 for m in outros if "<imagem ocultada>" in m["texto"])
    n_aud = sum(1 for m in outros if "<mensagem de voz omitida>" in m["texto"])
    tem_img, tem_aud = len(midias["imagem"]), len(midias["audio"])
    leia = [
        "# WhatsApp: grupo Nimbus + Renato - Iniciativas",
        "",
        f"Conteúdo dos outros participantes, de {inicio:%d/%m/%Y} (entrada do Helio no grupo) a {outros[-1]['dt']:%d/%m/%Y}.",
        "",
        "## Arquivos",
        "",
        f"- [mensagens_dos_outros.md](mensagens_dos_outros.md): {len(outros)} mensagens em ordem cronológica, com imagens e áudios ligados no ponto certo.",
        f"- [links_compartilhados.md](links_compartilhados.md): {total_links} links de referência, com o comentário de quem enviou.",
        f"- [midia/imagens/](midia/imagens/): {tem_img} de {n_img} imagens.",
        f"- [midia/audios/](midia/audios/): {tem_aud} de {n_aud} áudios (formato .ogg).",
        "- [midia/indice.json](midia/indice.json): autor, data, legenda e duração de cada mídia.",
        "- [extraido/](extraido/): exportação bruta da conversa inteira (inclui as mensagens do Helio).",
        "",
        "## Mensagens por pessoa",
        "",
    ]
    leia += [f"- {a}: {n}" for a, n in por_autor.most_common()]
    leia += [
        "",
        "## O que ficou de fora",
        "",
        "- Mensagens do Helio (pedido dele).",
        "- 4 documentos e 2 vídeos reenviados pelo Ederson: são arquivos do próprio Helio (Briefing-RedePill.pdf, mapa.html, RedePill-Estudo-de-Referencias.pdf, RedePill-Check-up-CTO.pdf e os dois vídeos).",
        "- 1 mensagem apagada pelo Renato em 28/11.",
        "",
    ]
    with open(os.path.join(BASE, "README.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(leia))

    sobras = [i[1] for t in midias.values() for i in t if not i[2]]
    print(f"mensagens dos outros: {len(outros)} | por autor: {dict(por_autor)}")
    print(f"links: {total_links} | imagens {tem_img}/{n_img} | audios {tem_aud}/{n_aud}")
    print(f"placeholders sem arquivo: {dict(pendentes)} | arquivos sem mensagem: {sobras}")


main()
