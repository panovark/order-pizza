import { createRoot } from "react-dom/client";
import Pizza from "./Pizza";

const App = () => {
  return (
    <div>
      <h1>Gorlami & Decoco - Order Now</h1>
      <Pizza
        name="Pepperoni"
        description="The classic."
        image={"/public/pizzas/pepperoni.webp"}
      />
      <Pizza
        name="Sicilian"
        description="The offer you cannot refuse."
        image={"/public/pizzas/sicilian.webp"}
      />
      <Pizza
        name="Quatro Formaggi"
        description="Four different cheeses together? Sounds delicious..."
        image={"/public/pizzas/four_cheese.webp"}
      />
      <Pizza
        name="Napolitana"
        description="Vegetarian, by the way!"
        image={"/public/pizzas/napolitana.webp"}
      />
      <Pizza
        name="Calabrese"
        description="The favorite one."
        image={"/public/pizzas/calabrese.webp"}
      />
    </div>
  );
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
