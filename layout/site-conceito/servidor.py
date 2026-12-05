"""Servidor local do conceito RedePill. Atende só nesta máquina.

Uso:  python servidor.py [porta]      (padrão: 8765)

- http://localhost:8765/            abre o site corrido (site.html)
- http://localhost:8765/porta.html  a entrada com Ele e Ela
- http://localhost:8765/index.html  a página de aprovação, com as pranchas

Não guarda nada na memória do navegador: recarregar sempre mostra a versão mais nova.
Entrega arquivos em partes (cabeçalho Range), como um servidor de verdade. Sem isso o
navegador não consegue pular para um ponto do vídeo, e as cápsulas não abrem.
"""
import functools
import http.server
import os
import re
import sys

PASTA = os.path.dirname(os.path.abspath(__file__))
PORTA = int(sys.argv[1]) if len(sys.argv) > 1 else 8765


class Manipulador(http.server.SimpleHTTPRequestHandler):
    _restante = None

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, max-age=0")
        self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    def do_GET(self):
        if self.path.split("?")[0] in ("/", ""):
            self.send_response(302)
            self.send_header("Location", "/site.html")
            self.end_headers()
            return
        super().do_GET()

    def send_head(self):
        self._restante = None
        pedido = self.headers.get("Range")
        if not pedido:
            return super().send_head()
        caminho = self.translate_path(self.path)
        achado = re.match(r"bytes=(\d*)-(\d*)$", pedido.strip())
        if not achado or not os.path.isfile(caminho):
            return super().send_head()
        inicio_txt, fim_txt = achado.group(1), achado.group(2)
        if inicio_txt == "" and fim_txt == "":
            return super().send_head()
        tamanho = os.path.getsize(caminho)
        if inicio_txt == "":
            inicio = max(0, tamanho - int(fim_txt))
            fim = tamanho - 1
        else:
            inicio = int(inicio_txt)
            fim = int(fim_txt) if fim_txt else tamanho - 1
        fim = min(fim, tamanho - 1)
        if inicio > fim or inicio >= tamanho:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{tamanho}")
            self.end_headers()
            return None
        arquivo = open(caminho, "rb")
        arquivo.seek(inicio)
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(caminho))
        self.send_header("Content-Range", f"bytes {inicio}-{fim}/{tamanho}")
        self.send_header("Content-Length", str(fim - inicio + 1))
        self.end_headers()
        self._restante = fim - inicio + 1
        return arquivo

    def copyfile(self, origem, destino):
        if self._restante is None:
            return super().copyfile(origem, destino)
        restante = self._restante
        self._restante = None
        while restante > 0:
            bloco = origem.read(min(65536, restante))
            if not bloco:
                break
            destino.write(bloco)
            restante -= len(bloco)

    def log_message(self, formato, *args):
        pass


if __name__ == "__main__":
    servidor = http.server.ThreadingHTTPServer(
        ("127.0.0.1", PORTA), functools.partial(Manipulador, directory=PASTA)
    )
    print(f"RedePill no ar em http://localhost:{PORTA}/ (Ctrl+C para parar)")
    servidor.serve_forever()
