"""Seed sample categories and digital products for local demonstration."""

from django.core.management.base import BaseCommand
from store.models import Category, Product


class Command(BaseCommand):
    help = "Create sample DevStore catalog entries"

    def handle(self, *args, **kwargs):
        samples = [
            ("Templates", "templates", "Templates para acelerar projetos"),
            ("UI Kits", "ui-kits", "Componentes de interface"),
            ("E-books", "ebooks", "Materiais de estudo"),
        ]

        cats = {
            slug: Category.objects.get_or_create(
                name=name,
                slug=slug,
                defaults={"description": desc},
            )[0]
            for name, slug, desc in samples
        }

        products = [
            (
                "Portfolio Starter",
                "portfolio-starter",
                "Template de portfólio para desenvolvedores",
                "Um portfólio responsivo e moderno para apresentar projetos e habilidades.",
                29.90,
                "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
                "templates",
                True,
            ),
            (
                "React UI Kit",
                "react-ui-kit",
                "Componentes React reutilizáveis",
                "Kit de componentes para acelerar interfaces web com visual consistente.",
                49.90,
                "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80",
                "ui-kits",
                True,
            ),
            (
                "Landing Page Pro",
                "landing-page-pro",
                "Template de landing page",
                "Layout pronto para páginas de apresentação de produtos e serviços.",
                39.90,
                "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
                "templates",
                False,
            ),
            (
                "Dev Ebook",
                "dev-ebook",
                "E-book de boas práticas",
                "Guia digital com conceitos e práticas para projetos de desenvolvimento.",
                19.90,
                "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
                "ebooks",
                False,
            ),
            (
                "Dashboard Kit",
                "dashboard-kit",
                "Dashboard UI para aplicações",
                "Conjunto de layouts para dashboards e aplicações administrativas.",
                59.90,
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
                "ui-kits",
                True,
            ),
        ]

        for name, slug, short, desc, price, image, cat, featured in products:
            Product.objects.update_or_create(
                slug=slug,
                defaults={
                    "name": name,
                    "short_description": short,
                    "description": desc,
                    "price": price,
                    "image_url": image,
                    "category": cats[cat],
                    "is_featured": featured,
                },
            )

        self.stdout.write(
            self.style.SUCCESS("DevStore catalog seeded.")
        )