const products = [];

const menus = [
  "Ajouter un produit",
  "Supprimer un produit",
  "Afficher tous les produits",
  "Quitter le programme",
];

function displayMenus() {
  for (const index in menus) {
    console.log(`${Number(index) + 1} -${menus[index]}`);
  }
}
function displayProducts() {
  for (const index in products) {
    console.log(`${Number(index) + 1} -${products[index]}`);
  }
}

function selectMenus() {
  process.stdout.write(
    "Quelle action souhaitez-vous éffectuer? Entrez le numéro: ",
  );
}

function productManagement(action) {
  switch (action) {
    case 0:
      process.stdout.write("Entrez le nom du produit: ");
      process.stdin.on("data", (data) => {
        products.push(data.toString().trim());
      });
      /*console.log(menus[action]);
            displayProducts()
            displayMenus()
            selectMenus();*/
      break;
    case 1:
      console.log(menus[action]);
      displayMenus();
      selectMenus();
      break;
    case 2:
      console.log(menus[action]);
      displayMenus();
      selectMenus();
      break;
    case 3:
      console.log(menus[action]);
      displayMenus();
      selectMenus();
      console.log("A bientot ...");
      process.exit();
      break;
    default:
      console.log("L'action n'existe pas");
      displayMenus();
      selectMenus();
      break;
  }
}

console.log("Bienvenue dans votre boutique");
console.log("");

// displayMenus()
// selectMenus();
// process.stdin.on("data", (data) => {
//     let action = Number(data.toString().trim()) - 1
//     productManagement(action)
// })

const body = document.querySelector("body");
const h1 = document.createElement("h1");
const title = document.createTextNode("Bienvenue dans votre boutique");
const div = document.createElement("div");
const nav = document.createElement("nav");
const ul = document.createElement("ul");
const main = document.createElement("main");

h1.appendChild(title);

body.appendChild(title);
body.appendChild(div);

div.appendChild(nav);
div.appendChild(main);
nav.appendChild(ul);

menus.map((menu, index) => {
  const li = document.createElement("li");
  const createMenuName = document.createTextNode(menu);
  li.setAttribute("id", index);
  li.appendChild(createMenuName);
  ul.appendChild(li);

  li.addEventListener("click", (event) => {
    const idLi = Number(li.getAttribute("id"));

    if (idLi === 0) {
      const form = document.createElement("form");
      form.setAttribute("name", "formProduct")
      const label = document.createElement("label");
      label.innerText = "Entrez le nom du produit"
      label.setAttribute("for","product")
      const input = document.createElement("input");
      input.setAttribute("id","product")
      input.setAttribute("name", "productName")

      const button = document.createElement("button")
      button.setAttribute("type","submit")
      button.innerText = "Ajouter"

      main.appendChild(form);
      form.appendChild(label);
      form.appendChild(input);
      form.appendChild(button)

      return;
    }
    if (idLi === 1) {
      console.log(menus[idLi]);
      return;
    }
    if (idLi === 2) {
      console.log(menus[idLi]);
      return;
    }
    if (idLi === 3) {
      console.log(menus[idLi]);
      return;
    }
  });
});
