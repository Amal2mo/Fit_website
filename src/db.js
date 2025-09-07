export const db = {
  banners: {
    men: "stylish-man-wearing-hat-standing-wardrobe.jpg",
    women: "women1.jpg",
  },

  tailors: {
    "zuhair-murad": {
      name: "Zuhair Murad",
      subCategories: {
        women: ["Dresses", "Tops", "Skirts"],
        men: ["Suits", "Shirts", "Pants", "jackets"],
      },
      products: {
        women: [
          {
            id: 80,
            name: "Technical cady cut-out dress with jewel detail",
            price: 11800,
            description:
              "Long dress made of flowing, lightweight technical cady that gently brushes against the skin and ensures a flawless look on any silhouette. The style features a bodice with cut outs, a satin exterior and tulle inserts, and is further embellished with jewel details at the neckline that add a touch of light to the garment.",
            subCategory: "Dresses",
            images: ["zu1.png", "zu12.png", "zu13.png"],
          },

          {
            id: 81,
            name: "Seamless, links-stitch knit long dress",
            price: 9800,
            description:
              "V-neck sleeveless long dress made from a seamless links-stitch knit. The piece features a skirt with vertical ribs, which create a panel-effect structure, adding texture and movement.Fabric: 53% cotton, 47% viscose",
            subCategory: "Dresses",
            images: ["zu3.png", "zu31.png"],
          },
          {
            id: 82,
            name: "Ottoman jersey sheath dress",
            price: 9500,
            description:
              "Sheath dress in stretch fabric that naturally follows the silhouette and exudes a sophisticated style that adapts to multiple occasions. The ottoman fabric creates refined raised ribs all over, making it unique and adaptable for multiple outfits.",
            subCategory: "Dresses",
            images: ["zu2.png", "zu21.png"],
          },
          {
            id: 83,
            name: "Technical cady blouse with gathered hem",
            price: 9500,
            description:
              "Technical cady blouse with a rounded neckline in a flowing, lightweight fabric that gently drapes across the body, offering an impeccable look to any silhouette. The style features wide sleeves with a cape-effect design and has a side press-stud opening at the gathered hem, creating a balloon effect.",
            subCategory: "Tops",
            images: ["zu4.png", "zu41.png"],
          },
          {
            id: 84,
            name: "Short-sleeved tie blouse in poplin",
            price: 1000,
            description:
              "Technical cady blouse with a rounded neckline in a flowing, lightweight fabric that gently drapes across the body, offering an impeccable look to any silhouette. The style features wide sleeves with a cape-effect design and has a side press-stud opening at the gathered hem, creating a balloon effect.",
            subCategory: "Tops",
            images: ["zu.png", "zuu.png"],
          },
          {
            id: 85,
            name: "Technical cady culottes",
            price: 1500,
            description:
              "Culottes made from technical cady, a flowing, lightweight fabric that gently drapes across the body, offering an impeccable look to any silhouette",
            subCategory: "Skirts",
            images: ["zu5.png", "zu41.png"],
          },
          {
            id: 86,
            name: "Jeu de Cartes motif wool-blend jacquard skirt with godet pleat",
            price: 1500,
            description:
              "Skirt with asymmetric hem and waist with godet pleats on the front and back, made of a wool blend.",
            subCategory: "Skirts",
            images: ["z15.png"],
          },
          {
            id: 87,
            name: "Compact stretch cotton panelled skirt",
            price: 1500,
            description:
              "Skirt with asymmetric hem and waist with godet pleats on the front and back, made of a wool blend.",
            subCategory: "Skirts",
            images: ["z16.png"],
          },
          {
            id: 88,
            name: "Waffle-effect knit flared skirt",
            price: 2600,
            description:
              "Skirt with asymmetric hem and waist with godet pleats on the front and back, made of a wool blend.",
            subCategory: "Skirts",
            images: ["z17.png", "z171.png"],
          },
          {
            id: 89,
            name: "Pencil skirt with a slit in compact mouliné wool grisaille",
            price: 2600,
            description:
              "Skirt with asymmetric hem and waist with godet pleats on the front and back, made of a wool blend.",
            subCategory: "Skirts",
            images: ["z181.png", "z18.png"],
          },
          //
          {
            id: 127,
            name: "High-waist wide-leg pants in burgundy",
            price: 3200,
            description:
              "Elegant wide-leg pants in deep burgundy tone with tailored waist and subtle decorative stitching. Perfect for office or evening wear.",
            subCategory: "Pants",
            images: [
              "3c067d1e-e569-4b68-bbf1-290008d85b94.jpg",
              "3ca16630-7137-4176-bce5-e4143a6e5d99.jpg",
            ],
          },
          {
            id: 128,
            name: "Satin teal wide-leg trousers",
            price: 3600,
            description:
              "Luxurious satin teal trousers with a fluid drape and high waist. Designed for both comfort and sophistication.",
            subCategory: "Pants",
            images: ["99b3363b-24b1-49e3-9d33-6add03a4b03c.jpg"],
          },
          {
            id: 129,
            name: "Burgundy flared pants with contrast stitching",
            price: 3100,
            description:
              "Flared high-waist pants in burgundy with visible contrast stitching. A chic and modern staple.",
            subCategory: "Pants",
            images: ["e9b31a2b-5744-4dfc-9754-2b0024af6770.jpg"],
          },
          {
            id: 130,
            name: "Green floral V-neck T-shirt",
            price: 1400,
            description:
              "Casual V-neck T-shirt in rich green, decorated with delicate white floral prints.",
            subCategory: "Tops",
            images: ["d71d68ef-ca42-4d71-afe1-1b7e023060df.jpg"],
          },
          {
            id: 131,
            name: "Aqua graphic T-shirt with floral emblem",
            price: 1500,
            description:
              "Round-neck aqua T-shirt with large floral emblem print. A bright and playful essential.",
            subCategory: "Tops",
            images: ["b5f6d760-ac63-4ccc-9e8b-110511d4d903.jpg"],
          },
          {
            id: 132,
            name: "Embroidered teal velvet blazer",
            price: 5200,
            description:
              "Tailored blazer in teal velvet with golden embroidery details at sleeves and trim. Luxurious evening wear.",
            subCategory: "Jackets",
            images: ["c8e40ccf-c297-4cf2-88d0-8477882e1997.jpg"],
          },
          {
            id: 133,
            name: "Teal suede biker jacket",
            price: 4600,
            description:
              "Modern biker jacket in teal suede with golden stitched details and side zip fastening.",
            subCategory: "Jackets",
            images: ["96dd6a69-7312-4e73-8b81-e3e22c7a0d0d.jpg"],
          },
          {
            id: 134,
            name: "Emerald velvet Mandarin-collar jacket",
            price: 5400,
            description:
              "Velvet fitted jacket with Mandarin collar and ornate golden buttons, cut in a slim tailored style.",
            subCategory: "Jackets",
            images: ["34b11a2c-e8ad-413a-81db-6c750db7833b.jpg"],
          },
          {
            id: 135,
            name: "Floral print midi dress",
            price: 3900,
            description:
              "Midi-length sleeveless dress in soft ivory with pink and green floral prints. Lightweight fabric with a belted waist.",
            subCategory: "Dresses",
            images: ["2dc08ca5-13b8-4942-b842-8da8546e4888.jpg"],
          },
          {
            id: 136,
            name: "Emerald velvet Mandarin-collar jacket",
            price: 5400,
            description:
              "Velvet fitted jacket in rich emerald green with Mandarin collar and ornate golden buttons. Tailored for a luxurious evening look.",
            subCategory: "Jackets",
            images: ["3c64e873-17c2-4f7d-93bd-e9366ae993d3.jpg"],
          },
          {
            id: 137,
            name: "Green lace evening dress",
            price: 4200,
            description:
              "Flowy midi dress in soft green with lace sleeves and V-neckline. Perfect for formal events or elegant evenings.",
            subCategory: "Dresses",
            images: ["32b30743-a8d2-4b48-b32a-c14f972b18db.jpg"],
          },
          {
            id: 138,
            name: "Emerald lace-trimmed midi dress",
            price: 4500,
            description:
              "Classic emerald green midi dress with lace trims on neckline and sleeves. Elegant silhouette with graceful flow.",
            subCategory: "Dresses",
            images: ["a95943bc-8085-4de2-87d1-0746169c27f2.jpg"],
          },
          {
            id: 139,
            name: "Embroidered emerald cocktail dress",
            price: 4800,
            description:
              "Cocktail dress in emerald with golden embroidery patterns throughout. Fitted waist and flared skirt for a timeless look.",
            subCategory: "Dresses",
            images: ["58beaf82-9a46-471c-adc3-3c6a247ea7f5.jpg"],
          },
          {
            id: 140,
            name: "Abstract geometric one-shoulder dress",
            price: 3900,
            description:
              "Statement one-shoulder dress with bold geometric color-blocking in blue, red, yellow, and black. Modern and artistic design.",
            subCategory: "Dresses",
            images: ["26aeec5b-ac38-4545-b983-9fad4100d05b.jpg"],
          },
          {
            id: 141,
            name: "Sleeveless aqua flare dress",
            price: 2800,
            description:
              "Sleeveless flare dress in bright aqua with a clean, minimal silhouette. Ideal for casual chic occasions.",
            subCategory: "Dresses",
            images: ["281c26fa-1278-4261-880d-772ca4de4910.jpg"],
          },
          {
            id: 142,
            name: "Teal V-neck fitted dress",
            price: 3100,
            description:
              "V-neck dress in teal with 3/4 sleeves and tailored waistline. A refined style for office and semi-formal settings.",
            subCategory: "Dresses",
            images: ["a5e35d5e-ce62-438e-91bc-ffd8172aed4e.jpg"],
          },
          {
            id: 143,
            name: "Dark teal short-sleeve flare dress",
            price: 3000,
            description:
              "Midi dress in dark teal with short sleeves and structured flare silhouette. Elegant yet simple design.",
            subCategory: "Dresses",
            images: ["37d2dc3e-3e74-48ce-b27d-58616ad2134b.jpg"],
          },
          {
            id: 144,
            name: "Teal satin blouse with beige trousers",
            price: 2700,
            description:
              "Silky teal blouse with long sleeves paired with high-waisted beige trousers. A classy combination for smart occasions.",
            subCategory: "Tops",
            images: ["df143c15-69ba-4c32-8ad1-9b997fb97fe3.jpg"],
          },
          {
            id: 145,
            name: "Emerald satin blouse with coral skirt",
            price: 2800,
            description:
              "Emerald satin blouse tucked into an asymmetric coral midi skirt. Vibrant and stylish set for day and evening looks.",
            subCategory: "Tops",
            images: ["77c8bb16-bfae-4edb-a452-eb1c0423cf7d.jpg"],
          },
          {
            id: 146,
            name: "Burgundy embroidered long-sleeve gown",
            price: 5200,
            description:
              "Elegant burgundy floor-length gown with puffed sleeves and delicate embroidery on the chest. A refined and timeless evening style.",
            subCategory: "Dresses",
            images: ["e3d529e6-6943-4527-9d34-486c20976ec4.jpg"],
          },
          {
            id: 147,
            name: "Teal embroidered high-neck gown",
            price: 5800,
            description:
              "Luxurious teal gown with high Mandarin collar and gold embroidery. Long sleeves and flared skirt for a royal look.",
            subCategory: "Dresses",
            images: ["4bf00924-475f-4550-966d-7afe868c28b8.jpg"],
          },
          {
            id: 148,
            name: "Satin teal embroidered cocktail dress",
            price: 4300,
            description:
              "Shiny satin teal cocktail dress with short flutter sleeves and silver embroidery accents. Perfect for parties and receptions.",
            subCategory: "Dresses",
            images: ["51de464b-9324-473c-b3ea-9c0b5112c717.jpg"],
          },
          {
            id: 149,
            name: "Burgundy pleated sleeveless gown",
            price: 5600,
            description:
              "Floor-length sleeveless gown in burgundy with ornate embroidered bodice and pleated skirt. A statement piece for grand occasions.",
            subCategory: "Dresses",
            images: ["534c3d9f-d9fb-4cfe-9456-34a532fb0324.jpg"],
          },
        ],
        men: [
          {
            id: 100,
            name: "Single-breasted jacket in technical jersey with a 3D micro-textured effect",
            price: 1800,
            description:
              "A comfortable and stylish stretch shuit, tailored for a perfect fit.",
            subCategory: "jackets",
            images: ["z1.png", "z12.png", "z13.png"],
          },
          {
            id: 101,
            name: "Glove-like nappa lambskin blouson",
            price: 5800,
            description:
              "A comfortable and stylish stretch jacket, tailored for a perfect fit.",
            subCategory: "jackets",
            images: ["z2.png", "z21.png"],
          },
          {
            id: 102,
            name: "ASV jersey T-shirt with embroidery and print of a woman and foliage",
            price: 1800,
            description:
              "A comfortable and stylish stretch T-shirt, tailored for a perfect fit.",
            subCategory: "Shirts",
            images: ["z3.png", "z31.png"],
          },
          {
            id: 103,
            name: "ASV Lyocell T-shirt with vintage-effect logo print",
            price: 1500,
            description:
              "A comfortable and stylish stretch T-shirt, tailored for a perfect fit.",
            subCategory: "Shirts",
            images: ["z4.png"],
          },
          {
            id: 104,
            name: "ASV printed-jersey T-shirt with oversized eagle",
            price: 1500,
            description:
              "A comfortable and stylish stretch T-shirt, tailored for a perfect fit.",
            subCategory: "Shirts",
            images: ["z5.png"],
          },
          {
            id: 105,
            name: "J06 slim-fit jeans in rinsed stretch denim with logo turn-ups",
            price: 2500,
            description:
              "A comfortable and stylish stretch pants, tailored for a perfect fit.",
            subCategory: "Pants",
            images: ["z6.png", "z61.png"],
          },
          {
            id: 106,
            name: "J75 Slim-fit, rinse-washed stretch denim jeans",
            price: 2500,
            description:
              "A comfortable and stylish stretch pants, tailored for a perfect fit.",
            subCategory: "Pants",
            images: ["z7.png"],
          },
          {
            id: 107,
            name: "Single-breasted, slim-fit suit in brushed stretch light wool",
            price: 5500,
            description:
              "A comfortable and stylish stretch suit, tailored for a perfect fit.",
            subCategory: "Suits",
            images: ["z8.png"],
          },
          {
            id: 108,
            name: "Single-breasted suit made of tropical light wool with a check motif",
            price: 6500,
            description:
              "A comfortable and stylish stretch suit, tailored for a perfect fit.",
            subCategory: "Suits",
            images: ["z9.png"],
          },
          {
            id: 109,
            name: "Single-breasted suit in a silky-finish grisaille",
            price: 8000,
            description:
              "A comfortable and stylish stretch suit, tailored for a perfect fit.",
            subCategory: "Suits",
            images: ["z10.png"],
          },
          {
            id: 110,
            name: "Crinkle nylon blouson with zip",
            price: 8000,
            description:
              "A comfortable and stylish stretch jacket, tailored for a perfect fit.",
            subCategory: "jackets",
            images: ["z11.png"],
          },
          {
            id: 111,
            name: "Pleated technical seersucker fabric trousers",
            price: 8000,
            description:
              "Trousers with an elasticated waist and belt loops made of technical seersucker",
            subCategory: "Pants",
            images: ["z121.png", "z122.png"],
          },
          {
            id: 112,
            name: "Double-breasted trench coat in virgin-wool satin",
            price: 19000,
            description:
              "Classic-cut double-breasted trench-style coat made of virgin-wool satin, a fresh fabric with a slight stretch.",
            subCategory: "jackets",
            images: ["z132.png", "z131.png"],
          },
          {
            id: 113,
            name: "Icon single-breasted jacket in cupro",
            price: 10000,
            description:
              "Classic-cut double-breasted trench-style coat made of virgin-wool satin, a fresh fabric with a slight stretch.",
            subCategory: "jackets",
            images: ["z141.png"],
          },
          {
            id: 114,
            name: "Teal double-breasted suede jacket",
            price: 7200,
            description:
              "Luxurious teal suede double-breasted jacket with wide lapels and metallic buttons. Perfect for modern elegance.",
            subCategory: "Jackets",
            images: ["c52647f2-4f4a-41a3-a693-182e78334491.jpg"],
          },
          {
            id: 115,
            name: "Navy corduroy single-breasted blazer",
            price: 6800,
            description:
              "Elegant navy corduroy blazer with slim fit tailoring and notch lapels. A stylish alternative for formal and semi-formal occasions.",
            subCategory: "Jackets",
            images: ["b9124a05-603e-4c6c-946b-eea4fa83dd56.jpg"],
          },
          {
            id: 116,
            name: "Navy corduroy jacket with tan trim",
            price: 6900,
            description:
              "Corduroy jacket in navy with tan contrast details on collar, cuffs, and hem. Adds a modern twist to casual looks.",
            subCategory: "Jackets",
            images: ["8a10aae7-1250-4a2a-83b6-92eea72a0201.jpg"],
          },
          {
            id: 117,
            name: "Navy corduroy jacket with suede patches",
            price: 7100,
            description:
              "Sophisticated navy corduroy jacket featuring brown suede elbow patches and trims for a heritage-inspired style.",
            subCategory: "Jackets",
            images: ["c7a6667c-9708-4466-bb31-edcc101c110b.jpg"],
          },
          {
            id: 118,
            name: "Navy V-neck T-shirt with emblem",
            price: 1800,
            description:
              "Classic slim-fit navy T-shirt with V-neckline and minimal gold chest emblem. Simple yet refined.",
            subCategory: "Shirts",
            images: ["7047624b-4ea5-4da5-b4e0-0f3c982395a4.jpg"],
          },
          {
            id: 119,
            name: "Teal athletic-fit T-shirt",
            price: 1700,
            description:
              "Performance-inspired teal T-shirt in breathable stretch fabric with a subtle texture. Ideal for casual and active wear.",
            subCategory: "Shirts",
            images: ["5e3b0de0-352c-4600-836a-3ffeb619aaa9.jpg"],
          },
          {
            id: 120,
            name: "Navy textured crew-neck T-shirt",
            price: 1600,
            description:
              "Short-sleeved crew-neck navy T-shirt with a tonal geometric texture. Modern, versatile, and comfortable.",
            subCategory: "Shirts",
            images: ["38220734-c41d-42e4-83a5-8459b86d2f01.jpg"],
          },
          {
            id: 121,
            name: "Navy V-neck T-shirt with embroidery",
            price: 1900,
            description:
              "Sophisticated navy V-neck T-shirt with delicate embroidered motifs in gold thread. Adds elegance to casual looks.",
            subCategory: "Shirts",
            images: ["e15b7483-e9dc-4394-b028-1fee9a5ba304.jpg"],
          },
          {
            id: 122,
            name: "Slim-fit navy dress trousers",
            price: 3500,
            description:
              "Tailored slim-fit trousers in navy wool blend with pressed creases and cuffed hems. A wardrobe essential.",
            subCategory: "Pants",
            images: ["bce9f511-bd8a-4a2c-bb04-26c197a305c0.jpg"],
          },
          {
            id: 123,
            name: "Classic navy suit trousers",
            price: 3800,
            description:
              "Classic navy trousers crafted from smooth wool blend fabric, designed to pair with blazers or dress shirts.",
            subCategory: "Pants",
            images: ["400b23ba-6cbb-42aa-a3d8-46c68de62d57.jpg"],
          },
          {
            id: 124,
            name: "Velvet navy suit with golden trim",
            price: 6500,
            description:
              "Elegant navy velvet suit detailed with golden trim, perfect for formal evening occasions.",
            subCategory: "Suits",
            images: ["655f0ede-723f-4e7b-a8ac-77b4fcee584e.jpg"],
          },
          {
            id: 125,
            name: "Velvet navy double-breasted suit with embroidery",
            price: 7200,
            description:
              "Luxurious navy velvet double-breasted suit with golden embroidery for a distinguished look.",
            subCategory: "Suits",
            images: ["75ba4c74-c3a8-447d-8af5-0e99ebe4b9dd.jpg"],
          },
          {
            id: 126,
            name: "Classic green formal suit",
            price: 5800,
            description:
              "Classic green suit with matching vest and tie, tailored for sophisticated business and formal wear.",
            subCategory: "Suits",
            images: ["7aadbb14-a223-4d5d-973a-15124f81e190.jpg"],
          },
          {
            id: 127,
            name: "Light blue three-piece suit",
            price: 6000,
            description:
              "Refined light blue three-piece suit with double-breasted vest, crafted from premium wool blend.",
            subCategory: "Suits",
            images: ["09a4d33e-d814-4e2a-981d-32ab2055b141.jpg"],
          },
          {
            id: 128,
            name: "Turquoise crew-neck shirt",
            price: 1800,
            description:
              "Casual turquoise short-sleeve shirt made from breathable fabric, ideal for relaxed smart looks.",
            subCategory: "Shirt",
            images: ["003b4e9c-790e-46e4-9d01-e15378ea0dd8.jpg"],
          },
          {
            id: 129,
            name: "Navy striped crew-neck shirt",
            price: 1900,
            description:
              "Navy short-sleeve shirt with subtle vertical stripes, designed for a modern casual outfit.",
            subCategory: "Shirt",
            images: ["34dfe0c5-f750-457e-975b-a1150476bbb1.jpg"],
          },
          {
            id: 130,
            name: "Navy patterned shirt with beige trousers",
            price: 2000,
            description:
              "Stylish navy patterned short-sleeve shirt, paired with beige trousers for a refined casual style.",
            subCategory: "Shirt",
            images: ["5edbd946-a9ac-461e-b685-0f9a33afc9fa.jpg"],
          },
          {
            id: 131,
            name: "Green textured crew-neck shirt",
            price: 1800,
            description:
              "Classic green crew-neck shirt in a light textured fabric, comfortable and versatile for daily wear.",
            subCategory: "Shirt",
            images: ["7717baa4-260f-4168-a294-42bdf0376238.jpg"],
          },
          {
            id: 132,
            name: "Emerald double-breasted jacket",
            price: 4800,
            description:
              "Emerald green double-breasted jacket tailored in suede finish, a statement piece for bold styles.",
            subCategory: "jackets",
            images: ["c52647f2-4f4a-41a3-a693-182e78334491.jpg"],
          },
          {
            id: 133,
            name: "Corduroy navy blazer",
            price: 4200,
            description:
              "Classic navy corduroy blazer with subtle detailing, combining elegance and comfort.",
            subCategory: "jackets",
            images: ["b9124a05-603e-4c6c-946b-eea4fa83dd56.jpg"],
          },
          {
            id: 134,
            name: "White linen classic suit",
            price: 5800,
            description:
              "Elegant white linen suit with a clean tailored cut, perfect for summer weddings and formal occasions.",
            subCategory: "Suits",
            images: ["ae589e22-d851-4d55-9c0d-ee1e13950ef1.jpg"],
          },
          {
            id: 135,
            name: "White three-piece linen suit",
            price: 6500,
            description:
              "Refined white three-piece suit in lightweight linen fabric, styled with a navy tie for contrast.",
            subCategory: "Suits",
            images: ["f336e0fa-f164-41ef-818b-abedd7d76568.jpg"],
          },
          {
            id: 136,
            name: "Black satin tuxedo",
            price: 7200,
            description:
              "Classic black satin tuxedo with peak lapel and white tie, designed for black-tie events and galas.",
            subCategory: "Suits",
            images: ["8edebe57-ed5d-4cd6-ac70-d1baebfd71c6.jpg"],
          },
          {
            id: 137,
            name: "Black striped double-breasted suit",
            price: 6900,
            description:
              "Sophisticated black double-breasted suit with bold white pinstripes, ideal for modern business style.",
            subCategory: "Suits",
            images: ["edf7868a-d703-4435-bec2-b330627f4d1c.jpg"],
          },
        ],
      },
    },
    "elie-saab": {
      name: "Elie Saab",
      subCategories: {
        men: ["Suits", "Shirts", "Pants"],
        women: ["Dresses", "Tops", "Skirts"],
      },
      products: {
        men: [
          {
            id: 201,
            name: "Pima-jersey T-shirt with logo print",
            price: 1800,
            description:
              "A comfortable and stylish stretch shirt, tailored for a perfect fit.",
            subCategory: "Shirts",
            images: ["e2.png", "e22.png", "e23.png"],
          },
          {
            id: 202,
            name: "ASV Double jersey drawstring joggers",
            price: 2500,
            description:
              "Classic tailored pants made from high-quality fabric.",
            subCategory: "Pants",
            images: ["e12.png", "e1.png", "e13.png"],
          },
          {
            id: 203,
            name: "Soft-finish micro-armure cotton shirt",
            price: 2000,
            description:
              "Classic tailored Shirts made from high-quality fabric.",
            subCategory: "Shirts",
            images: ["e3.png", "e32.png", "e33.png"],
          },
          {
            id: 204,
            name: "Single-breasted, regular-fit suit made of stretch light wool with a micro check motif",
            price: 10000,
            description:
              "Classic tailored suits made from high-quality fabric.",
            subCategory: "Suits",
            images: ["e4.png", "e42.png", "e43.png"],
          },
          {
            id: 205,
            name: "Slim-fit single-breasted suit in monochromatic micro-jacquard light wool",
            price: 10000,
            description:
              "Classic tailored suits made from high-quality fabric.",
            subCategory: "Suits",
            images: ["e5.png", "e52.png"],
          },
          {
            id: 206,
            name: "J06 Slim-fit jeans in 12 oz comfort denim",
            price: 10000,
            description:
              "Classic tailored pants made from high-quality fabric.",
            subCategory: "Pants",
            images: ["e6.png", "e61.png"],
          },
        ],
        women: [
          {
            id: 301,
            name: "Regular Fit T-Shirts",
            price: 5500,
            description: "Fabric: 100% cotton",
            subCategory: "Tops",
            images: ["eg1.png", "eg12.png"],
          },
          {
            id: 302,
            name: "Leather longuette skirt",
            price: 6500,
            description:
              "Skirt made of leather, a statement piece that redefines femininity with a bold and contemporary attitude",
            subCategory: "Skirts",
            images: ["eg2.png", "eg21.png"],
          },
          {
            id: 303,
            name: "Sheath dress with allover logo",
            price: 6500,
            description:
              "This sheath dress combines elegance and modernity with a fabric embellished with an allover tone-on-tone logo.",
            subCategory: "Dresses",
            images: ["eg3.png"],
          },
        ],
      },
    },
    "Giorgio Armani": {
      name: "Giorgio Armani",
      subCategories: {
        women: ["Dresses", "Tops", "Skirts"],
        men: ["Suits", "Shirts", "Pants", "jackets"],
      },
      products: {
        men: [
          {
            id: 401,
            name: "Armani's Signature Shirt",
            price: 3100,
            description:
              "The iconic Armani shirt, a symbol of timeless style and sophistication.",
            subCategory: "Shirts",
            images: ["g1.avif", "g12.avif", "g13.avif"],
          },
          {
            id: 402,
            name: "Soho Line single-breasted tuxedo in wool crêpe",
            price: 3100,
            description:
              "The ultimate symbol of elegance, the tuxedo is a must-have of the refined men’s wardrobe.",
            subCategory: "Suits",
            images: ["g4.png", "g41.png"],
          },
          {
            id: 403,
            name: "Cupro and viscose flat-front trousers with a micro chevron motif",
            price: 5100,
            description:
              "Unstructured, relaxed lines give these flat-front trousers a laid-back attitude.",
            subCategory: "Pants",
            images: ["g5.png", "g51.png"],
          },
          {
            id: 404,
            name: "Single-breasted, stretch plain-knit wool seersucker jacket",
            price: 1100,
            description:
              "Laid-back, single-breasted jacket made from stretch wool seersucker. Highly versatile, it completes daytime looks in hallmark Giorgio Armani style.",
            subCategory: "jackets",
            images: ["g6.png", "g61.png"],
          },
        ],
        women: [
          {
            id: 601,
            name: "Single-breasted waistcoat in jacquard silk and wool",
            price: 3100,
            description:
              "Single-breasted waistcoat made of silk and wool in an opulent jacquard with an irregular geometric motif adding movement.",
            subCategory: "Tops",
            images: ["g1.png"],
          },
          {
            id: 602,
            name: "Long Dresses",
            price: 3100,
            description:
              "Fabric: 100% polyamide; outer layer: 90% glass, 10% polyester; lining: 100% silk (mulberry)",
            subCategory: "Dresses",
            images: ["g2.png", "g21.png"],
          },
          {
            id: 603,
            name: "Stretch, wool crêpe midi skirt",
            price: 2100,
            description:
              "Midi skirt made of stretch wool crêpe, with a slinky line that enhances the feminine silhouette.",
            subCategory: "Skirts",
            images: ["g3.png", "g31.png"],
          },
        ],
      },
    },
  },
};
