"""Prepara as fotos de apoio da Landing Page.

Coloque os arquivos originais em fotos-recebidas/ com os nomes 1 a 5 (jpg, png ou webp):
  1 = certidão sendo carimbada      -> abertura (hero)
  2 = aliança e caneta              -> dúvidas frequentes
  3 = martelo, casas e família      -> serviços (partilha e guarda)
  4 = mãos entrelaçadas e alianças  -> situações
  5 = martelo e alianças no contrato -> o escritório

Uso: npm run fotos   (ou: python scripts/preparar-fotos.py)
Gera arquivos WebP otimizados em src/assets/fotos/, recortados no tamanho de cada espaço.
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "fotos-recebidas"
OUT = ROOT / "src" / "assets" / "fotos"

# número recebido -> (nome do espaço, largura, altura) — mantenha igual a src/config/photos.js
SLOTS = {
    "1": ("hero", 1280, 853),
    "2": ("duvidas", 960, 720),
    "3": ("servicos", 1200, 675),
    "4": ("situacoes", 592, 444),
    "5": ("escritorio", 726, 545),
}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    found = 0
    for number, (name, width, height) in SLOTS.items():
        matches = [p for p in SRC.glob(f"{number}.*") if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}]
        if not matches:
            print(f"[faltando] fotos-recebidas/{number}.* ({name})")
            continue
        image = ImageOps.exif_transpose(Image.open(matches[0])).convert("RGB")
        # Recorta no centro para a proporção do espaço, sem ampliar além do original.
        target = ImageOps.fit(image, (width, height), Image.LANCZOS, centering=(0.5, 0.5))
        if image.width < width or image.height < height:
            print(f"[aviso] {matches[0].name} tem {image.size}, menor que {width}x{height}; foi ampliada.")
        target.save(OUT / f"{name}.webp", "WEBP", quality=80, method=6)
        print(f"[ok] {matches[0].name} -> src/assets/fotos/{name}.webp ({width}x{height})")
        found += 1
    print(f"{found} de {len(SLOTS)} fotos preparadas.")


if __name__ == "__main__":
    main()
