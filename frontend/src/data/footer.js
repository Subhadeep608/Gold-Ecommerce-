
export const footerColumns = [
    {
        title: 'Shop',
        links: [
            { label: 'Gold Jewellery', path: '/products?metal=gold' },
            { label: 'Diamond Jewellery', path: '/products?diamond=yes' },
            { label: 'Platinum Jewellery', path: '/products?metal=platinum' },
            { label: 'Collections', path: '/products' },
            { label: 'Gifts', path: '/products' },
        ],
    },
    {
        title: 'Customer Care',
        links: [
            { label: 'Contact Us', path: '/pages/contact-us' },
            { label: 'Shipping Information', path: '/pages/shipping' },
            { label: 'Returns & Exchange', path: '/pages/returns' },
            { label: 'Jewellery Care', path: '/pages/jewellery-care' },
            { label: 'FAQs', path: '/pages/faqs' },
        ],
    },
    {
        title: 'About Aurelle',
        links: [
            { label: 'Our Story', path: '/pages/about-us' },
            { label: 'Craftsmanship', path: '/pages/craftsmanship' },
            { label: 'Privacy Policy', path: '/pages/privacy-policy' },
            { label: 'Terms & Conditions', path: '/pages/terms' },
        ],
    },
];

// Social links use plain text because lucide-react no longer ships brand icons.
export const socialLinks = [
    { label: 'Instagram', url: 'https://instagram.com' },
    { label: 'Facebook', url: 'https://facebook.com' },
    { label: 'Pinterest', url: 'https://pinterest.com' },
    { label: 'YouTube', url: 'https://youtube.com' },
];