import random
from decimal import Decimal
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from horses.models import Breed, Horse
from forum.models import Category, Topic, Comment
from django.utils.text import slugify

User = get_user_model()

class Command(BaseCommand):
    help = 'Seeds SQLite database with rich demo data'

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding database with rich data...")

        # 1. Create Demo Users
        users_info = [
            ('demo_user', 'demo@sarpanah.com', 'Democrat Seller', 'Lahore'),
            ('equestrian_king', 'king@sarpanah.com', 'Royal Stables', 'Islamabad'),
            ('tent_pegger_pro', 'pegger@sarpanah.com', 'National Tent Pegging Champion', 'Faisalabad'),
            ('babar_racer', 'babar@sarpanah.com', 'Derby Trainer', 'Karachi')
        ]
        user_objs = []
        for username, email, bio, loc in users_info:
            u, created = User.objects.get_or_create(username=username, defaults={'email': email, 'bio': bio, 'location': loc, 'is_seller': True})
            if created:
                u.set_password('sarpanah123')
                u.save()
            user_objs.append(u)
        demo_user = user_objs[0]
        self.stdout.write(f"Verified {len(user_objs)} users.")

        # 2. Create Breeds
        breeds_data = [
            {'name': 'Marwari', 'origin': 'local', 'country': 'Pakistan / India', 'known_for': 'Tent Pegging, Endurance, Inward-turning ears'},
            {'name': 'Desi / Pakistani Native', 'origin': 'local', 'country': 'Pakistan', 'known_for': 'Hardiness, Local Competitions, Agility'},
            {'name': 'Thoroughbred', 'origin': 'imported', 'country': 'United Kingdom', 'known_for': 'Derby Racing, Agility, Speed'},
            {'name': 'Arabian', 'origin': 'imported', 'country': 'Middle East', 'known_for': 'Endurance, Elegant Head, Stamina'},
            {'name': 'Andalusian', 'origin': 'imported', 'country': 'Spain', 'known_for': 'Dressage, Classical Riding, Strength'},
            {'name': 'Friesian', 'origin': 'imported', 'country': 'Netherlands', 'known_for': 'Carriage Driving, Show, Jet Black Coat'},
            {'name': 'Quarter Horse', 'origin': 'imported', 'country': 'USA', 'known_for': 'Sprinting, Working Cow Horse, Western'},
            {'name': 'Akhal-Teke', 'origin': 'imported', 'country': 'Turkmenistan', 'known_for': 'Metallic Gloss Coat, Long Distance'}
        ]
        
        breed_objs = []
        for bd in breeds_data:
            breed, _ = Breed.objects.get_or_create(
                name=bd['name'],
                defaults={
                    'slug': slugify(bd['name']),
                    'origin_country': bd['country'],
                    'known_for': bd['known_for'],
                    'description': f"The {bd['name']} is famous for its exceptional traits in {bd['known_for'].lower()}."
                }
            )
            breed_objs.append(breed)
        self.stdout.write(f"Verified {len(breed_objs)} breeds.")

        # 3. Create Horses
        horse_list = [
            ('Sultan-e-Hind', 'Marwari', 'stallion', 5, 'Bay', 15.2, 'tent_pegging', 2500000, 'Lahore', 'Son of Champion Royal Prince'),
            ('Badal', 'Marwari', 'stallion', 4, 'Chestnut', 15.3, 'tent_pegging', 1800000, 'Faisalabad', 'Pure Marwari bloodline with inward ears'),
            ('Thunder Bolt', 'Thoroughbred', 'gelding', 3, 'Black', 16.1, 'racing', 3500000, 'Karachi', 'Grandson of Epsom Derby Winner'),
            ('Shahzada', 'Arabian', 'stallion', 6, 'Grey', 14.3, 'breeding', 4200000, 'Islamabad', 'Certified Arabian import pedigree'),
            ('Bijli', 'Desi / Pakistani Native', 'mare', 4, 'Palomino', 14.2, 'riding', 950000, 'Multan', 'Gentle trail riding mare'),
            ('Rustom', 'Marwari', 'stallion', 7, 'Black', 15.4, 'tent_pegging', 3000000, 'Sahiwal', 'Multiple trophy winner in national tent pegging'),
            ('Golden Arrow', 'Quarter Horse', 'gelding', 5, 'Palomino', 15.0, 'polo', 1600000, 'Lahore', 'Quick turning speed, perfect polo pony'),
            ('Duchess', 'Friesian', 'mare', 5, 'Black', 16.2, 'show', 5500000, 'Islamabad', 'Purebred Dutch import with long wavy mane'),
            ('Dara', 'Andalusian', 'stallion', 6, 'Dapple Grey', 15.3, 'show', 4800000, 'Peshawar', 'High-school dressage trained stallion'),
            ('Sher-e-Punjab', 'Marwari', 'stallion', 8, 'Bay', 15.5, 'tent_pegging', 2800000, 'Gujranwala', 'Proved sire of top tent pegging colts'),
            ('Zara', 'Thoroughbred', 'filly', 2, 'Brown', 15.1, 'racing', 1900000, 'Karachi', 'Unraced 2yo with huge speed potential'),
            ('Desert Star', 'Akhal-Teke', 'stallion', 4, 'Golden Metallic', 15.3, 'endurance', 6000000, 'Quetta', 'Rare metallic coat color, extreme endurance')
        ]

        for h_info in horse_list:
            h_name, b_name, gender, age, color, height, purpose, price, loc, ped = h_info
            try:
                breed_obj = Breed.objects.get(name=b_name)
            except Breed.DoesNotExist:
                breed_obj = breed_objs[0]

            Horse.objects.get_or_create(
                name=h_name,
                defaults={
                    'owner': random.choice(user_objs),
                    'breed': breed_obj,
                    'gender': gender,
                    'age_years': age,
                    'color': color,
                    'height_hands': Decimal(str(height)),
                    'purpose': purpose,
                    'price': Decimal(price),
                    'negotiable': True,
                    'location': loc,
                    'pedigree': ped,
                    'description': f"{h_name} is a top quality {b_name} with superb athletic build and calm temperament.",
                    'status': 'available'
                }
            )
        self.stdout.write(f"Populated sqlite database with {Horse.objects.count()} horses.")

        # 4. Create Forum Categories & Topics
        cats_data = [
            {'name': 'Tent Pegging Corner', 'icon': '🏇', 'desc': 'Spear technique, target placement, and club competitions.'},
            {'name': 'Breeding & Pedigree', 'icon': '🧬', 'desc': 'Bloodlines, stud services, and foal care.'},
            {'name': 'Veterinary & Care', 'icon': '⚕️', 'desc': 'Equine health, nutrition, shoeing, and first aid.'},
            {'name': 'Marketplace Help', 'icon': '🛒', 'desc': 'Buying advice, transportation, and vet checks.'}
        ]
        
        for cd in cats_data:
            cat, _ = Category.objects.get_or_create(
                name=cd['name'],
                defaults={
                    'slug': slugify(cd['name']),
                    'description': cd['desc'],
                    'icon': cd['icon']
                }
            )
            # Add topic
            topic, t_created = Topic.objects.get_or_create(
                category=cat,
                title=f"Guide to {cat.name} for Beginners",
                defaults={
                    'author': demo_user,
                    'content': f"Welcome to {cat.name}! Share your questions, tips, and experiences with the community.",
                    'is_pinned': True
                }
            )
            if t_created:
                Comment.objects.create(
                    topic=topic,
                    author=user_objs[1],
                    content="Great topic! Looking forward to learning more from fellow members."
                )

        self.stdout.write(self.style.SUCCESS('Successfully updated SQLite database with rich data!'))
