import AmericanoImg from "../assets/Americano.png";
import CappuccinoImg from "../assets/Cappuccino.png";
import ColdChocolateImg from "../assets/Coldchocolate.png";
import ExpressoImg from "../assets/Expresso.png";
import FlatWhiteImg from "../assets/FlatWhite.png";
import LatteImg from "../assets/Latte.png";
import MatchaImg from "../assets/Matcha.png";
import MochaImg from "../assets/Mocha.png";

export const products = [
  {
    id: 1,
    name: "Americano",
    image: AmericanoImg,
    price: "$4.00",
    desc: "Smooth espresso diluted with hot water for a bold, clean taste.",
    ingredients: ["Espresso", "Hot Water"],
    rating: 4.5,
    sales: [
      { month: "Jan", cups: 180 }, { month: "Feb", cups: 220 },
      { month: "Mar", cups: 260 }, { month: "Apr", cups: 300 },
      { month: "May", cups: 340 }, { month: "Jun", cups: 380 },
    ],
  },
  {
    id: 2,
    name: "Cappuccino",
    image: CappuccinoImg,
    price: "$4.50",
    desc: "Creamy foam meets rich espresso in perfect harmony.",
    ingredients: ["Espresso", "Steamed Milk", "Milk Foam"],
    rating: 4.8,
    sales: [
      { month: "Jan", cups: 200 }, { month: "Feb", cups: 240 },
      { month: "Mar", cups: 280 }, { month: "Apr", cups: 320 },
      { month: "May", cups: 400 }, { month: "Jun", cups: 450 },
    ],
  },
  {
    id: 3,
    name: "Cold Chocolate",
    image: ColdChocolateImg,
    price: "$5.00",
    desc: "Chilled chocolate blended with ice and a touch of cream.",
    ingredients: ["Chocolate", "Milk", "Ice", "Cream"],
    rating: 4.6,
    sales: [
      { month: "Jan", cups: 150 }, { month: "Feb", cups: 180 },
      { month: "Mar", cups: 220 }, { month: "Apr", cups: 260 },
      { month: "May", cups: 300 }, { month: "Jun", cups: 340 },
    ],
  },
  {
    id: 4,
    name: "Espresso",
    image: ExpressoImg,
    price: "$3.50",
    desc: "Rich, bold shot of pure coffee energy.",
    ingredients: ["Espresso"],
    rating: 4.9,
    sales: [
      { month: "Jan", cups: 120 }, { month: "Feb", cups: 180 },
      { month: "Mar", cups: 220 }, { month: "Apr", cups: 300 },
      { month: "May", cups: 260 }, { month: "Jun", cups: 340 },
    ],
  },
  {
    id: 5,
    name: "Flat White",
    image: FlatWhiteImg,
    price: "$5.25",
    desc: "Velvety microfoam poured over a double shot of espresso.",
    ingredients: ["Espresso", "Steamed Milk", "Microfoam"],
    rating: 4.7,
    sales: [
      { month: "Jan", cups: 160 }, { month: "Feb", cups: 200 },
      { month: "Mar", cups: 240 }, { month: "Apr", cups: 280 },
      { month: "May", cups: 320 }, { month: "Jun", cups: 360 },
    ],
  },
  {
    id: 6,
    name: "Latte",
    image: LatteImg,
    price: "$5.00",
    desc: "Smooth milk blended with espresso, topped with light foam.",
    ingredients: ["Espresso", "Steamed Milk", "Foam"],
    rating: 4.8,
    sales: [
      { month: "Jan", cups: 150 }, { month: "Feb", cups: 200 },
      { month: "Mar", cups: 260 }, { month: "Apr", cups: 310 },
      { month: "May", cups: 380 }, { month: "Jun", cups: 420 },
    ],
  },
  {
    id: 7,
    name: "Matcha",
    image: MatchaImg,
    price: "$5.50",
    desc: "Premium Japanese matcha whisked with steamed milk.",
    ingredients: ["Matcha Powder", "Steamed Milk", "Sugar"],
    rating: 4.6,
    sales: [
      { month: "Jan", cups: 130 }, { month: "Feb", cups: 170 },
      { month: "Mar", cups: 210 }, { month: "Apr", cups: 250 },
      { month: "May", cups: 290 }, { month: "Jun", cups: 330 },
    ],
  },
  {
    id: 8,
    name: "Mocha",
    image: MochaImg,
    price: "$5.75",
    desc: "Chocolate meets coffee perfection in every sip.",
    ingredients: ["Espresso", "Chocolate", "Steamed Milk", "Cream"],
    rating: 4.9,
    sales: [
      { month: "Jan", cups: 100 }, { month: "Feb", cups: 160 },
      { month: "Mar", cups: 190 }, { month: "Apr", cups: 250 },
      { month: "May", cups: 300 }, { month: "Jun", cups: 350 },
    ],
  },
];