import { ShieldCheck, Truck, RefreshCcw, Gem, Award, BadgeCheck, Sparkles } from 'lucide-react';

export const promoBanners = [
    {
        id: 'promo-1',
        eyebrow: 'Limited Time',
        title: 'Flat 15% off on making charges',
        text: 'On all gold jewellery above ₹20,000.',
        cta: 'Shop Gold',
        path: '/products?metal=gold',
        bg: 'from-gold-100 to-gold-50',
    },
    {
        id: 'promo-2',
        eyebrow: 'Gift Guide',
        title: 'Complimentary gift wrap on every order',
        text: 'Make every moment feel special.',
        cta: 'Shop Gifts',
        path: '/products',
        bg: 'from-blush to-cream',
    },
];

// span = full Tailwind class names, so Tailwind can detect them.
export const bridalGallery = [
    { id: 'g1', title: 'The Temple Bride', image: '/images/gallery/g1.jpg', span: 'col-span-2 row-span-2' },
    { id: 'g2', title: 'Pearl Perfection', image: '/images/gallery/g2.jpg', span: '' },
    { id: 'g3', title: 'Floral Details', image: '/images/gallery/g3.jpg', span: '' },
    { id: 'g4', title: 'Classic Gold', image: '/images/gallery/g4.webp', span: '' },
    { id: 'g5', title: 'Hand-set Stones', image: '/images/gallery/g5.jpg', span: '' },
    { id: 'g6', title: 'Royal Heirlooms', image: '/images/gallery/g6.jpg', span: 'col-span-2' },
    { id: 'g7', title: 'Modern Bridal', image: '/images/gallery/g7.jpg', span: 'col-span-2' },
];

// Sample reviews for design only. Replace with real customer reviews before launch.
export const testimonials = [
    { id: 't1', name: 'Ananya R.', city: 'Bhubaneswar', rating: 5, text: 'The ring looked even better in person. Packaging was beautiful and delivery was on time.' },
    { id: 't2', name: 'Priya S.', city: 'Mumbai', rating: 5, text: 'I bought my wedding necklace here. The craftsmanship is exceptional and the team was very helpful.' },
    { id: 't3', name: 'Meera K.', city: 'Bengaluru', rating: 4, text: 'Lovely designs, and the certificate and hallmark details gave me complete confidence.' },
    { id: 't4', name: 'Sneha D.', city: 'Delhi', rating: 5, text: 'A perfect anniversary gift. The diamond earrings sparkle beautifully.' },
    { id: 't5', name: 'Kavita M.', city: 'Pune', rating: 5, text: 'Easy exchange process and honest pricing. I will definitely shop again.' },
];

export const benefits = [
    { id: 'b1', icon: ShieldCheck, title: 'Hallmarked Purity', text: 'Every gold piece is tested and certified for purity.' },
    { id: 'b2', icon: Truck, title: 'Free Insured Shipping', text: 'Safe, tracked delivery to your doorstep.' },
    { id: 'b3', icon: RefreshCcw, title: 'Easy Exchange', text: 'Simple exchange and buy-back on your jewellery.' },
    { id: 'b4', icon: Gem, title: 'Lifetime Maintenance', text: 'Free cleaning and polishing, always.' },
];

export const articles = [
    { id: 'a1', slug: 'how-to-choose-your-engagement-ring', category: 'Buying Guide', title: 'How to choose the perfect engagement ring', excerpt: 'Cut, clarity, colour and carat explained in simple terms.', date: 'Dec 10, 2026', image: '/images/articles/a1.webp' },
    { id: 'a2', slug: 'gold-purity-explained', category: 'Education', title: '22K vs 18K gold: which one is right for you?', excerpt: 'Understand purity, durability and value before you buy.', date: 'Nov 28, 2026', image: '/images/articles/a2.jpg' },
    { id: 'a3', slug: 'caring-for-your-jewellery', category: 'Care Tips', title: 'Simple ways to keep your jewellery shining', excerpt: 'Storage and cleaning habits that protect your pieces.', date: 'Nov 15, 2026', image: '/images/articles/a3.webp' },
];

// Show only certifications your real business actually holds.
export const certifications = [
    { id: 'c1', icon: BadgeCheck, title: 'BIS Hallmarked', text: 'Gold purity you can trust' },
    { id: 'c2', icon: Award, title: 'Certified Diamonds', text: 'Independent lab certificates' },
    { id: 'c3', icon: ShieldCheck, title: 'Secure Payments', text: 'Encrypted checkout' },
    { id: 'c4', icon: Sparkles, title: '100% Authentic', text: 'Ethically sourced materials' },
];


