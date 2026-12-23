// Items with a `mega` object open a mega menu. Items without one are plain links.
export const navItems = [
    {
        label: 'Gold Jewellery',
        path: '/products?metal=gold',
        mega: {
            columns: [
                {
                    title: 'Shop by Type',
                    links: [
                        { label: 'Gold Rings', path: '/products?metal=gold&category=rings' },
                        { label: 'Gold Necklaces', path: '/products?metal=gold&category=necklaces' },
                        { label: 'Gold Earrings', path: '/products?metal=gold&category=earrings' },
                    ],
                },
                {
                    title: 'Shop by Purity',
                    links: [
                        { label: '22 Karat', path: '/products?metal=gold&purity=22k' },
                        { label: '18 Karat', path: '/products?metal=gold&purity=18k' },
                        { label: '14 Karat', path: '/products?metal=gold&purity=14k' },
                    ],
                },
                {
                    title: 'Shop by Occasion',
                    links: [
                        { label: 'Daily Wear', path: '/products?metal=gold&occasion=daily' },
                        { label: 'Wedding', path: '/products?metal=gold&occasion=wedding' },
                        { label: 'Festive', path: '/products?metal=gold&occasion=festive' },
                    ],
                },
            ],
            featured: {
                eyebrow: 'Heritage Edit',
                title: 'Timeless gold, crafted for generations',
                cta: 'Explore Gold',
                path: '/products?metal=gold',
            },
        },
    },
    {
        label: 'Diamond Jewellery',
        path: '/products?metal=diamond',
        mega: {
            columns: [
                {
                    title: 'Shop by Type',
                    links: [
                        { label: 'Diamond Rings', path: '/products?diamond=yes&category=rings' },
                        { label: 'Diamond Earrings', path: '/products?diamond=yes&category=earrings' },
                        { label: 'Diamond Pendants', path: '/products?diamond=yes&category=pendants' },
                    ],
                },
                {
                    title: 'Shop by Style',
                    links: [
                        { label: 'Solitaire', path: '/products?diamond=solitaire' },
                        { label: 'Cluster', path: '/products?diamond=cluster' },
                        { label: 'Eternity', path: '/products?diamond=eternity' },
                    ],
                },
                {
                    title: 'Shop by Occasion',
                    links: [
                        { label: 'Engagement', path: '/products?diamond=yes&occasion=engagement' },
                        { label: 'Anniversary', path: '/products?diamond=yes&occasion=anniversary' },
                        { label: 'Party Wear', path: '/products?diamond=yes&occasion=party' },
                    ],
                },
            ],
            featured: {
                eyebrow: 'Sparkle Edit',
                title: 'Brilliance that marks every milestone',
                cta: 'Explore Diamonds',
                path: '/products?diamond=yes',
            },
        },
    },
    {
        label: 'Platinum Jewellery',
        path: '/products?metal=platinum',
        mega: {
            columns: [
                {
                    title: 'Shop by Type',
                    links: [
                        { label: 'Platinum Rings', path: '/products?metal=platinum&category=rings' },
                        { label: 'Platinum Bands', path: '/products?metal=platinum&category=bands' },
                        { label: 'Platinum Chains', path: '/products?metal=platinum&category=chains' },
                    ],
                },
                {
                    title: 'For Couples',
                    links: [
                        { label: 'Couple Bands', path: '/products?metal=platinum&occasion=couple' },
                        { label: 'Engagement Rings', path: '/products?metal=platinum&occasion=engagement' },
                        { label: 'Wedding Bands', path: '/products?metal=platinum&occasion=wedding' },
                    ],
                },
                {
                    title: 'Shop by Price',
                    links: [
                        { label: 'Under ₹25,000', path: '/products?metal=platinum&price=0-25000' },
                        { label: '₹25,000 - ₹50,000', path: '/products?metal=platinum&price=25000-50000' },
                        { label: 'Above ₹50,000', path: '/products?metal=platinum&price=50000-999999' },
                    ],
                },
            ],
            featured: {
                eyebrow: 'Pure Platinum',
                title: 'Rare, lasting and effortlessly modern',
                cta: 'Explore Platinum',
                path: '/products?metal=platinum',
            },
        },
    },
    { label: 'Earrings', path: '/products?category=earrings' },
    { label: 'Rings', path: '/products?category=rings' },
    { label: 'Necklaces', path: '/products?category=necklaces' },
    { label: 'Bangles', path: '/products?category=bangles' },
    { label: 'Bracelets', path: '/products?category=bracelets' },
    { label: 'Mangalsutra', path: '/products?category=mangalsutra' },
    {
        label: 'Collections',
        path: '/products',
        mega: {
            columns: [
                {
                    title: 'Signature',
                    links: [
                        { label: 'Bridal Bloom', path: '/products?collection=bridal-bloom' },
                        { label: 'Heritage Gold', path: '/products?collection=heritage-gold' },
                        { label: 'Everyday Glow', path: '/products?collection=everyday-glow' },
                    ],
                },
                {
                    title: 'Inspired By',
                    links: [
                        { label: 'Temple Jewellery', path: '/products?collection=temple' },
                        { label: 'Floral', path: '/products?collection=floral' },
                        { label: 'Minimal', path: '/products?collection=minimal' },
                    ],
                },
                {
                    title: 'Discover',
                    links: [
                        { label: 'New Arrivals', path: '/products?sort=newest' },
                        { label: 'Best Sellers', path: '/products?sort=popular' },
                        { label: 'All Collections', path: '/products' },
                    ],
                },
            ],
            featured: {
                eyebrow: 'New Season',
                title: 'Discover our latest collections',
                cta: 'Shop New Arrivals',
                path: '/products?sort=newest',
            },
        },
    },
    {
        label: 'Gifts',
        path: '/products',
        mega: {
            columns: [
                {
                    title: 'Gifts For',
                    links: [
                        { label: 'Her', path: '/products?gift=her' },
                        { label: 'Him', path: '/products?gift=him' },
                        { label: 'Kids', path: '/products?gift=kids' },
                    ],
                },
                {
                    title: 'By Occasion',
                    links: [
                        { label: 'Birthday', path: '/products?gift=birthday' },
                        { label: 'Anniversary', path: '/products?gift=anniversary' },
                        { label: 'Wedding', path: '/products?gift=wedding' },
                    ],
                },
                {
                    title: 'By Budget',
                    links: [
                        { label: 'Under ₹10,000', path: '/products?price=0-10000' },
                        { label: '₹10,000 - ₹30,000', path: '/products?price=10000-30000' },
                        { label: 'Luxury Gifts', path: '/products?price=30000-999999' },
                    ],
                },
            ],
            featured: {
                eyebrow: 'Gift Guide',
                title: 'Find a gift they will treasure forever',
                cta: 'Shop Gifts',
                path: '/products',
            },
        },
    },
];