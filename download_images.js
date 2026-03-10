const https = require('https');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'images', 'products');

if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
}

// Curated list of high-quality, professional, no-human artisan bakery images from Unsplash
const imagesToDownload = [
    { name: 'cinnamon-cruffin.png', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200' },
    { name: 'apple-turnover.png', url: 'https://images.unsplash.com/photo-1582043431642-6f4c6a465c41?auto=format&fit=crop&q=80&w=1200' },
    { name: 'strawberry-tartlette.png', url: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=1200' },
    { name: 'lemon-meringue-pie.png', url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=1200' },
    { name: 'chocolate-hazelnut-babka.png', url: 'https://images.unsplash.com/photo-1549413204-62955518b52a?auto=format&fit=crop&q=80&w=1200' },
    { name: 'cheese-garlic-croissant.png', url: 'https://images.unsplash.com/photo-1586516343513-39d2bc103afb?auto=format&fit=crop&q=80&w=1200' },
    { name: 'vanilla-mille-feuille.png', url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=1200' },
    { name: 'caramel-pecan-sticky-bun.png', url: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=1200' },
    { name: 'blueberry-scone.png', url: 'https://images.unsplash.com/photo-1586985289906-4069f0cfa05d?auto=format&fit=crop&q=80&w=1200' },
    { name: 'country-sourdough.png', url: 'https://images.unsplash.com/photo-1585478229136-7cd3b1d1f4da?auto=format&fit=crop&q=80&w=1200' },
    { name: 'french-baguette.png', url: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1200' },
    { name: 'rosemary-focaccia.png', url: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=1200' },
    { name: 'rustic-rye-loaf.png', url: 'https://images.unsplash.com/photo-1516053331613-f421f6608882?auto=format&fit=crop&q=80&w=1200' },
    { name: 'walnut-cranberry-boule.png', url: 'https://images.unsplash.com/photo-1498509082531-ec2e23504a51?auto=format&fit=crop&q=80&w=1200' },
    { name: 'jalapeno-cheddar-loaf.png', url: 'https://images.unsplash.com/photo-1550317138-1f3ef41859bb?auto=format&fit=crop&q=80&w=1200' },
    { name: 'pumpernickel-loaf.png', url: 'https://images.unsplash.com/photo-1509440159596-17b54a39527f?auto=format&fit=crop&q=80&w=1200' },
    { name: 'garlic-knot-pull-apart.png', url: 'https://images.unsplash.com/photo-1539136788836-569d1f34b261?auto=format&fit=crop&q=80&w=1200' },
    { name: 'multigrain-seeded-loaf.png', url: 'https://images.unsplash.com/photo-1511216335311-5a5071768f0b?auto=format&fit=crop&q=80&w=1200' }
];

function downloadFile(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, response => {
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close(resolve);
            });
        }).on('error', err => {
            fs.unlink(dest, () => reject(err));
        });
    });
}

(async () => {
    console.log('Starting image downloads...');
    for (const img of imagesToDownload) {
        const dest = path.join(imagesDir, img.name);
        try {
            await downloadFile(img.url, dest);
            console.log(`Successfully downloaded: ${img.name}`);
        } catch (err) {
            console.error(`Error downloading ${img.name}: ${err.message}`);
        }
    }
    console.log('All image downloads complete!');
})();
