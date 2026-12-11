#!/usr/bin/env python3
"""
Genera guion y estructura para ambos videos de acertijo.
Uso:
  python3 -I generar_guion.py "<Película>" "<Escena icónica>" "<Detalle 1>" "<Detalle 2>" "<Detalle 3>" "<Dato curioso>"
"""

import sys
import json
from datetime import datetime

def generar_guion(titulo, escena, d1, d2, d3, dato):
    """Genera estructura JSON con guiones para Video 1 y 2."""

    # Normalizar entrada
    titulo = titulo.strip()
    escena = escena.strip()

    guion = {
        "metadata": {
            "titulo": titulo,
            "fecha_creacion": datetime.now().isoformat(),
            "escena_acertijo": escena,
            "detalles_unicos": [d1.strip(), d2.strip(), d3.strip()],
            "dato_interesante": dato.strip()
        },
        "video_1_acertijo": {
            "duracion": "3s exactos",
            "seccion_visual": {
                "timecode": "0:00-0:03",
                "contenido": escena,
                "efecto": "fade in oscuro → escena brilla"
            },
            "seccion_voz": {
                "timecode": "0:00-0:01.5",
                "locutora": "voz misterio (NO Alex)",
                "texto": f"{d1}. {d2}. ¿Qué película es?"
            },
            "seccion_texto_pantalla": {
                "timecode": "0:02.5-0:03",
                "contenido": "¿Qué película es?",
                "estilo": "blanco | fondo oscuro | bold | legible"
            },
            "musica": {
                "duracion": "1-2s",
                "tipo": "gancho viral corto",
                "notas": "1-2 notas, impacto"
            },
            "caption_tiktok": "La respuesta está en mi perfil 👇🎬 ¿Qué película es?",
            "hashtags": ["#AdivinaLaPelicula", "#Cine", f"#{titulo.replace(' ', '')[:20]}"]
        },
        "video_2_respuesta": {
            "duracion": "10-15s total",
            "seccion_1_titulo": {
                "timecode": "0:00-0:01.5",
                "contenido": f"RESPUESTA: {titulo.upper()}",
                "fondo": "color característico de la película",
                "estilo": "letra grande | legible"
            },
            "seccion_2_explicacion": {
                "timecode": "0:01.5-0:09.5",
                "duracion": "8s",
                "voz": "Alex o locutora (tono seguro)",
                "script": f"Personaje con {d1.lower()}. Lugar: {d2.lower()}. Efecto: {d3.lower()}. Su firma es {dato.lower()}.",
                "frames_visuales": [
                    "Frame 1: Personaje principal + vestuario",
                    "Frame 2: Lugar icónico",
                    "Frame 3: Efecto visual o momento clave",
                    "Frame 4: Inserto gráfico (dato curioso)"
                ],
                "cambio_escena": "cada 2-3s"
            },
            "seccion_3_cierre": {
                "timecode": "0:09.5-0:11.5",
                "duracion": "2s",
                "contenido": "¿La adivinaste? 🎞️ Mira mi perfil para más acertijos.",
                "estilo": "fade out hacia siguiente video"
            },
            "caption_tiktok": f"Respuesta: {titulo}. El acertijo está 👆 (video anterior).",
            "hashtags": ["#AdivinaLaPelicula", "#Cine", f"#{titulo.replace(' ', '')[:20]}", "#ReseñaPelícula"],
            "estilo": "Toon de cine (creador-tendencias) | colores vivos | insertos gráficos"
        },
        "validacion": {
            "checkpoints": [
                "✓ Video 1: 3 segundos exactos",
                "✓ Video 1: Se reconoce sin audio",
                "✓ Video 2: 10-15 segundos",
                "✓ Video 2: Estilo Toon de cine",
                "✓ Ambos: Formato 9:16 vertical",
                "✓ Ambos: 1080p mínimo",
                "✓ Película sin duplicados (revisar registro)"
            ]
        }
    }

    return guion

def main():
    if len(sys.argv) < 7:
        print("Uso:")
        print('  python3 -I generar_guion.py "<Película>" "<Escena>" "<D1>" "<D2>" "<D3>" "<Dato>"')
        print()
        print("Ejemplo:")
        print('  python3 -I generar_guion.py "Beetlejuice" "Espejo con cara verde"')
        print('    "Personaje verde con rayas" "Misterio en el espejo" "Entrada icónica"')
        print('    "125 años entre mundos"')
        sys.exit(1)

    titulo = sys.argv[1]
    escena = sys.argv[2]
    d1 = sys.argv[3]
    d2 = sys.argv[4]
    d3 = sys.argv[5]
    dato = sys.argv[6]

    guion = generar_guion(titulo, escena, d1, d2, d3, dato)

    # Guardar JSON
    filename = f"guion-acertijo-{titulo.replace(' ', '-').lower()}.json"
    with open(filename, 'w', encoding='utf-8') as f:
        json.dump(guion, f, indent=2, ensure_ascii=False)

    print(f"✅ Guion generado: {filename}")
    print()
    print(f"📹 VIDEO 1 (ACERTIJO - 3s):")
    print(f"   Escena: {escena}")
    print(f"   Voz: {guion['video_1_acertijo']['seccion_voz']['texto']}")
    print()
    print(f"🎬 VIDEO 2 (RESPUESTA - 10-15s):")
    print(f"   Título: {titulo.upper()}")
    print(f"   Script: {guion['video_2_respuesta']['seccion_2_explicacion']['script']}")
    print()
    print("💾 JSON guardado. Úsalo para generar ambos videos con HyperFrames + Toon de cine.")

if __name__ == "__main__":
    main()
