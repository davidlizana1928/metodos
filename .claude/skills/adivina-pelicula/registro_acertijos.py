#!/usr/bin/env python3
"""
Registro de acertijos: qué películas ya tienen acertijo activo.
Uso:
  python3 -I registro_acertijos.py buscar "<Película>"
  python3 -I registro_acertijos.py crear "<Película>" "<URL_PARTE_1>"
  python3 -I registro_acertijos.py estado "<Película>" "activo|desactivado"
  python3 -I registro_acertijos.py listar
"""

import sys
import json
import os
import pathlib
from datetime import datetime

REGISTRO_FILE = str(pathlib.Path(__file__).resolve().parents[3] / "videos tiktok" / "acertijos-registro.json")

def cargar_registro():
    if os.path.exists(REGISTRO_FILE):
        with open(REGISTRO_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {}

def guardar_registro(data):
    os.makedirs(os.path.dirname(REGISTRO_FILE), exist_ok=True)
    with open(REGISTRO_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def buscar(titulo):
    reg = cargar_registro()
    titulo_key = titulo.lower().strip()

    if titulo_key in reg:
        entry = reg[titulo_key]
        print(f"✅ ACERTIJO ACTIVO: {titulo}")
        print(f"   Creado: {entry.get('creado')}")
        print(f"   Parte 1: {entry.get('url_parte_1')}")
        print(f"   Estado: {entry.get('estado', 'activo')}")
        return True
    else:
        print(f"❌ No hay acertijo para: {titulo}")
        return False

def crear(titulo, url_parte_1):
    reg = cargar_registro()
    titulo_key = titulo.lower().strip()

    if titulo_key in reg and reg[titulo_key].get('estado') == 'activo':
        print(f"⚠️  Ya existe acertijo activo para: {titulo}")
        return False

    reg[titulo_key] = {
        "titulo": titulo,
        "url_parte_1": url_parte_1,
        "creado": datetime.now().isoformat(),
        "estado": "activo"
    }
    guardar_registro(reg)
    print(f"✅ Acertijo creado: {titulo}")
    print(f"   {url_parte_1}")
    return True

def cambiar_estado(titulo, nuevo_estado):
    reg = cargar_registro()
    titulo_key = titulo.lower().strip()

    if titulo_key not in reg:
        print(f"❌ No existe acertijo para: {titulo}")
        return False

    reg[titulo_key]["estado"] = nuevo_estado
    guardar_registro(reg)
    print(f"✅ Estado actualizado: {titulo} → {nuevo_estado}")
    return True

def listar():
    reg = cargar_registro()
    if not reg:
        print("📭 No hay acertijos registrados.")
        return

    print("📋 ACERTIJOS ACTIVOS:")
    for key, data in reg.items():
        if data.get('estado') == 'activo':
            print(f"  • {data['titulo']}")
            print(f"    {data['url_parte_1']}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python3 -I registro_acertijos.py <comando> [args]")
        sys.exit(1)

    cmd = sys.argv[1]

    if cmd == "buscar" and len(sys.argv) > 2:
        buscar(sys.argv[2])
    elif cmd == "crear" and len(sys.argv) > 3:
        crear(sys.argv[2], sys.argv[3])
    elif cmd == "estado" and len(sys.argv) > 3:
        cambiar_estado(sys.argv[2], sys.argv[3])
    elif cmd == "listar":
        listar()
    else:
        print("❌ Comando no reconocido o faltan argumentos")
