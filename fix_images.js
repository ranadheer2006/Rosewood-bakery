const fs = require('fs');
async function fixMenu() {
    let content = fs.readFileSync('js/menu-data.js', 'utf8');
    
    const getIds = async (query, count) => {
        const res = await fetch(`https://unsplash.com/napi/search/photos?query=${query}&per_page=30`);
        const data = await res.json();
        return data.results.slice(0, count).map(x => x.id);
    };

    const pastryIds = await getIds('pastry%20croissant', 15);
    const breadIds = await getIds('artisan%20bread%20sourdough', 15);
    const cakeIds = await getIds('cake%20dessert%20slice', 15);
    const coffeeIds = await getIds('coffee%20latte', 5);

    const allIds = {
        "Viennoiserie & Pastries": pastryIds,
        "Artisan Breads": breadIds,
        "Cakes & Desserts": cakeIds,
        "Beverages & Coffee": coffeeIds
    };

    const parts = content.split('const menuData = ');
    const codeBefore = parts[0];
    const parts2 = parts[1].split(';\r\n\r\nfunction renderMenu()');
    let arrayString = parts2[0];
    let codeAfter = ';\r\n\r\nfunction renderMenu()' + parts2[1];
    
    if (parts2.length === 1) { // Fallback for \n vs \r\n
        const parts3 = parts[1].split(';\n\nfunction renderMenu()');
        arrayString = parts3[0];
        codeAfter = ';\n\nfunction renderMenu()' + parts3[1];
    }
    
    // We can evaluate the array literal directly
    const menuData = eval(arrayString);
    
    menuData.forEach(cat => {
        const ids = allIds[cat.category];
        cat.items.forEach((item, index) => {
            // Protect chosen images for specific products
            if (item.name === "Classic Butter Croissant") {
                item.img = "images/products/croissant.png";
                return;
            }
            if (item.name === "Pain au Chocolat") {
                item.img = "images/products/pain-au-chocolat.png";
                return;
            }
            if (item.name === "Almond Frangipane Tart") {
                item.img = "images/products/almond-tart.png";
                return;
            }
            if (item.name === "Seasonal Fruit Danish") {
                item.img = "images/products/fruit-danish.png";
                return;
            }
            if (item.name === "Pistachio Éclair") {
                item.img = "images/products/pistachio-eclair.png";
                return;
            }
            if (item.name === "Classic Palmier") {
                item.img = "images/products/palmier.png";
                return;
            }
            if (item.name === "Cinnamon Cruffin") {
                item.img = "images/products/cinnamon-cruffin.png";
                return;
            }
            if (item.name === "Apple Turnover") {
                item.img = "images/products/apple-turnover.png";
                return;
            }
            if (item.name === "Strawberry Tartlette") {
                item.img = "images/products/strawberry-tartlette.png";
                return;
            }
            if (item.name === "Lemon Meringue Pie") {
                item.img = "images/products/lemon-meringue-pie.png";
                return;
            }
            if (item.name === "Chocolate Hazelnut Babka") {
                item.img = "images/products/chocolate-hazelnut-babka.png";
                return;
            }
            if (item.name === "Cheese & Garlic Croissant") {
                item.img = "images/products/cheese-garlic-croissant.png";
                return;
            }
            if (item.name === "Vanilla Mille-Feuille") {
                item.img = "images/products/vanilla-mille-feuille.png";
                return;
            }
            if (item.name === "Caramel Pecan Sticky Bun") {
                item.img = "images/products/caramel-pecan-sticky-bun.png";
                return;
            }
            if (item.name === "Blueberry Scone") {
                item.img = "images/products/blueberry-scone.png";
                return;
            }
            if (item.name === "Country Sourdough Bread") {
                item.img = "images/products/country-sourdough.png";
                return;
            }
            if (item.name === "French Baguette") {
                item.img = "images/products/french-baguette.png";
                return;
            }
            if (item.name === "Rosemary Sea Salt Focaccia") {
                item.img = "images/products/rosemary-focaccia.png";
                return;
            }
            if (item.name === "Rustic Rye Loaf") {
                item.img = "images/products/rustic-rye-loaf.png";
                return;
            }
            if (item.name === "Walnut & Cranberry Boule") {
                item.img = "images/products/walnut-cranberry-boule.png";
                return;
            }
            if (item.name === "Jalapeño Cheddar Loaf") {
                item.img = "images/products/jalapeno-cheddar-loaf.png";
                return;
            }
            if (item.name === "Pumpernickel Loaf") {
                item.img = "images/products/pumpernickel-loaf.png";
                return;
            }
            if (item.name === "Garlic Knot Pull-Apart") {
                item.img = "images/products/garlic-knot-pull-apart.png";
                return;
            }
            if (item.name === "Multigrain Seeded Loaf") {
                item.img = "images/products/multigrain-seeded-loaf.png";
                return;
            }
            if(ids && ids[index]) {
                item.img = `https://images.unsplash.com/photo-${ids[index]}?auto=format&fit=crop&q=80&w=600`;
            } else if (ids && ids[0]) {
                item.img = `https://images.unsplash.com/photo-${ids[0]}?auto=format&fit=crop&q=80&w=600`;
            }
        });
    });

    const newContent = codeBefore + 'const menuData = ' + JSON.stringify(menuData, null, 4) + codeAfter;
    fs.writeFileSync('js/menu-data.js', newContent);
    console.log("SUCCESS");
}
fixMenu().catch(err => console.error(err));
