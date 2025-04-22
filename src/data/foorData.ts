import chicken1 from "../assets/chicken1.webp";
import chicken2 from "../assets/chicken2.webp";
import chicken3 from "../assets/chicken3.webp";
import chicken4 from "../assets/chicken4.webp";
import sea1 from "../assets/sea1.webp";
import sea2 from "../assets/sea2.webp";
import sea3 from "../assets/sea3.webp";
import sea4 from "../assets/sea4.webp";
import burger1 from "../assets/burger1.webp";
import burger2 from "../assets/burger2.webp";
import burger3 from "../assets/burger3.webp";
import burger4 from "../assets/burger4.webp";
import meal1 from "../assets/meal1.webp";
import meal2 from "../assets/meal2.webp";
import meal3 from "../assets/meal3.webp";
import meal4 from "../assets/meal4.webp";
import chinese1 from "../assets/chinese1.webp";
import chinese2 from "../assets/chinese2.webp";
import chinese3 from "../assets/chinese3.webp";
import chinese4 from "../assets/chinese4.webp";
import veg1 from "../assets/veg1.webp";
import veg2 from "../assets/veg2.webp";
import veg3 from "../assets/veg3.webp";
import veg4 from "../assets/veg4.webp";
import asian1 from "../assets/asian1.webp";
import asian2 from "../assets/asian2.webp";
import asian3 from "../assets/asian3.webp";
import asian4 from "../assets/asian4.webp";
import indian1 from "../assets/indian1.webp";
import indian2 from "../assets/indian2.webp";
import indian3 from "../assets/indian3.webp";
import indian4 from "../assets/indian3.webp";
import english1 from "../assets/english1.webp";
import english2 from "../assets/english2.webp";
import english3 from "../assets/english3.webp";
import english4 from "../assets/english4.webp";
import american1 from "../assets/american1.webp";
import american2 from "../assets/american2.webp";
import american3 from "../assets/american3.webp";
import american4 from "../assets/american4.webp";
import salad1 from "../assets/salad1.webp";
import salad2 from "../assets/salad2.webp";
import salad3 from "../assets/salad3.webp";
import salad4 from "../assets/salad4.webp";
import drink1 from "../assets/drink1.webp";
import drink2 from "../assets/drink2.webp";
import drink3 from "../assets/drink3.webp";
import drink4 from "../assets/drink4.webp";
import dessert1 from "../assets/dessert1.webp";
import dessert2 from "../assets/dessert2.webp";
import dessert3 from "../assets/dessert3.webp";
import dessert4 from "../assets/dessert4.webp";


const foodData = [
  // Chicken
  { id: 1, name: "Chicken And Olive Pizza", price: 190, rating: 4.5, image: chicken1, category: "Chicken", 
    description: "A mouthwatering fusion of tender chicken and savory olives, all baked on a crispy, golden pizza base. Expertly crafted with layers of melted cheese and a zesty sauce, this pizza is a perfect balance of flavor and texture, bringing a unique twist to your pizza experience." 
  },
  { id: 2, name: "Chicken Masala", price: 990, rating: 5.0, image: chicken2, category: "Chicken", 
    description: "A rich and creamy chicken curry infused with the bold flavors of traditional Indian spices. Slow-cooked to perfection by our chefs, this dish offers a deep, comforting taste that will transport you to the heart of India with every bite." 
  },
  { id: 3, name: "Roasted Chicken", price: 650, rating: 2.5, image: chicken3, category: "Chicken", 
    description: "Slow-roasted to golden perfection, this chicken is seasoned with a blend of herbs and spices, delivering a tender and juicy bite with a savory, crispy skin. A classic dish, perfect for those who appreciate simple, time-honored cooking." 
  },
  { id: 4, name: "Chicken Wings", price: 280, rating: 3.9, image: chicken4, category: "Chicken", 
    description: "Crispy, golden chicken wings seasoned with our secret blend of spices. Perfect for snacking or sharing, they offer a crunchy texture and smoky flavor that keeps you coming back for more." 
  },
  { id: 17, name: "Spicy Chicken Nuggets", price: 320, rating: 4.2, image: chicken1, category: "Chicken", 
    description: "Tender chicken pieces coated in a spicy, crispy batter that packs a flavorful punch. Paired with a cool dipping sauce, these nuggets are perfect for those who crave bold and spicy snacks." 
  },
  { id: 18, name: "Garlic Chicken", price: 410, rating: 4.3, image: chicken2, category: "Chicken", 
    description: "Succulent chicken cooked in a rich garlic sauce, delivering a savory and aromatic experience. The golden-crisp edges complement the juicy interior, making every bite an irresistible blend of flavors." 
  },
  { id: 19, name: "Chicken Drumsticks", price: 370, rating: 4.1, image: chicken3, category: "Chicken", 
    description: "Juicy drumsticks marinated with a blend of spices and roasted to perfection. Each bite reveals a tender, flavorful chicken that pairs perfectly with your favorite dipping sauces." 
  },
  { id: 20, name: "Tandoori Chicken", price: 450, rating: 4.6, image: chicken4, category: "Chicken", 
    description: "Expertly marinated in a mix of aromatic spices and yogurt, then chargrilled to smoky perfection. This dish is a true celebration of traditional Indian cooking, offering a rich flavor and a tender texture that will leave you wanting more." 
  },

  // Seafood
  { id: 5, name: "Grilled Salmon", price: 450, rating: 4.7, image: sea1, category: "Seafood", 
    description: "Perfectly grilled to highlight the natural richness of the salmon, seasoned with fresh herbs and a hint of lemon. This dish is a testament to the chef’s expertise in bringing out the best in fresh seafood." 
  },
  { id: 6, name: "Shrimp Skewers", price: 380, rating: 4.3, image: sea2, category: "Seafood", 
    description: "Plump, juicy shrimp marinated in a blend of spices and grilled to perfection. These skewers deliver a smoky flavor with a delicate sweetness, making them the ultimate treat for seafood lovers." 
  },
  { id: 7, name: "Crab Curry", price: 590, rating: 4.8, image: sea3, category: "Seafood", 
    description: "A luxurious crab curry simmered in a rich, flavorful sauce infused with aromatic spices. The crab meat is tender and succulent, making each bite a true celebration of the sea." 
  },
  { id: 8, name: "Fish Fry", price: 290, rating: 4.0, image: sea4, category: "Seafood", 
    description: "Crispy golden-brown fish, perfectly fried to achieve a satisfying crunch. Paired with savory sides, this dish offers a simple yet deeply satisfying flavor that captures the essence of coastal cuisine." 
  },
  { id: 21, name: "Lobster Roll", price: 670, rating: 4.4, image: sea1, category: "Seafood", 
    description: "Tender lobster meat nestled in a buttery, toasted roll, dressed with a touch of mayo and fresh herbs. The perfect balance of indulgence and simplicity, this roll is the epitome of seafood elegance." 
  },
  { id: 22, name: "Prawn Masala", price: 420, rating: 4.2, image: sea2, category: "Seafood", 
    description: "Juicy prawns cooked in a rich, spiced curry sauce, offering an explosion of bold, authentic flavors. The masala sauce is thick, creamy, and fragrant, perfectly complementing the sweetness of the prawns." 
  },
  { id: 23, name: "Seafood Platter", price: 850, rating: 4.6, image: sea3, category: "Seafood", 
    description: "An abundant platter of the freshest seafood, including prawns, fish, and crab, served with savory sides. A perfect dish for sharing, bringing together a variety of textures and flavors in one indulgent meal." 
  },
  { id: 24, name: "Butter Garlic Fish", price: 370, rating: 4.5, image: sea4, category: "Seafood", 
    description: "Delicately pan-fried fish, drizzled with a rich garlic butter sauce. The sauce complements the tender fish beautifully, creating a dish that is simple, elegant, and bursting with flavor." 
  },

  // Burger
  { id: 9, name: "Classic Burger", price: 150, rating: 4.2, image: burger1, category: "Burger", 
    description: "A juicy beef patty, melted cheese, and fresh vegetables, all sandwiched between a soft, toasted bun. This timeless classic is made with high-quality ingredients and offers the ultimate burger experience." 
  },
  { id: 10, name: "Cheese Fries", price: 180, rating: 3.9, image: burger2, category: "Burger", 
    description: "Golden, crispy fries smothered in melted cheese, creating the perfect comfort food. The gooey cheese and crispy fries come together for a satisfying snack or side dish you can’t resist." 
  },
  { id: 11, name: "Veggie Burger", price: 135, rating: 4.1, image: burger3, category: "Burger", 
    description: "A delicious veggie patty made from fresh vegetables and grains, topped with tangy sauce and crisp lettuce. It’s the perfect option for those who want a healthy yet flavorful burger alternative." 
  },
  { id: 12, name: "Double Patty Burger", price: 160, rating: 4.6, image: burger4, category: "Burger", 
    description: "Two juicy beef patties stacked high with melted cheese, crispy bacon, and fresh veggies. A hearty, indulgent burger that satisfies even the biggest appetites." 
  },
  { id: 25, name: "Bacon Cheese Burger", price: 190, rating: 4.7, image: burger1, category: "Burger", 
    description: "A savory beef patty topped with crispy bacon and melted cheese, all held together in a soft bun. The smoky bacon adds an irresistible crunch and flavor to this burger classic." 
  },
  { id: 26, name: "BBQ Burger", price: 200, rating: 4.3, image: burger2, category: "Burger", 
    description: "A delicious beef patty topped with smoky BBQ sauce, crispy onions, and melted cheese. This burger brings a sweet and smoky flavor that’s a true crowd-pleaser." 
  },
  { id: 27, name: "Spicy Chicken Burger", price: 210, rating: 4.5, image: burger3, category: "Burger", 
    description: "A spicy, crispy chicken patty with fresh veggies and a zesty sauce, all sandwiched between a soft bun. Perfect for those who love a bit of heat in their meals." 
  },
  { id: 28, name: "Mushroom Melt", price: 220, rating: 4.4, image: burger4, category: "Burger", 
    description:"Two juicy beef patties stacked high with melted cheese, crispy bacon, and fresh veggies. A hearty, indulgent burger that satisfies even the biggest appetites." 
  },
    // Combo
    { id: 13, name: "Family Combo Meal", price: 400, rating: 4.5, image: meal1, category: "Combo", 
      description: "A hearty family meal that brings everyone together with crispy fries, flavorful chicken, and fresh sides. Perfectly balanced and designed to satisfy, this combo is a crowd favorite that ensures everyone leaves happy." 
    },
    { id: 14, name: "Lunch Combo", price: 350, rating: 4.0, image: meal2, category: "Combo", 
      description: "Ideal for a midday pick-me-up, this lunch combo offers crispy fries, a juicy burger, and refreshing sides. It's a quick, satisfying meal packed with flavors to fuel your afternoon." 
    },
    { id: 15, name: "Dinner Combo", price: 550, rating: 4.7, image: meal3, category: "Combo", 
      description: "End your day with a fulfilling dinner combo featuring a perfectly grilled main dish, crispy fries, and delicious sides. Crafted with care by our chefs, this meal is the perfect way to unwind and enjoy a satisfying evening." 
    },
    { id: 16, name: "Value Combo", price: 250, rating: 4.3, image: meal4, category: "Combo", 
      description: "Get great value with this combo! Featuring a crispy main dish, fries, and sides, it’s the perfect budget-friendly option that doesn’t compromise on taste or satisfaction." 
    },
    { id: 29, name: "Super Saver Combo", price: 390, rating: 4.6, image: meal1, category: "Combo", 
      description: "For those who love variety, this super saver combo delivers a perfect mix of your favorite dishes with fries and sides. Crafted to give you the best value without skimping on flavor, it’s an all-in-one delight!" 
    },
    { id: 30, name: "Happy Combo", price: 420, rating: 4.2, image: meal2, category: "Combo", 
      description: "Brighten your day with the Happy Combo, offering a delicious mix of crispy fries, savory main dishes, and sides that will make every bite a cheerful experience." 
    },
    { id: 31, name: "Evening Combo", price: 460, rating: 4.5, image: meal3, category: "Combo", 
      description: "This evening combo is the perfect choice to unwind, featuring a satisfying main dish paired with golden fries and tasty sides. Perfect for a cozy dinner or sharing with friends." 
    },
    { id: 32, name: "Kids Combo", price: 310, rating: 4.4, image: meal4, category: "Combo", 
      description: "A kid-friendly combo designed with the little ones in mind! A juicy, tender burger, crispy fries, and sides that are sure to delight, making it a perfect meal for children." 
    },

    // chinese food 
    { id: 33, name: "Kung Pao Chicken", price: 340, rating: 4.5, image: chinese1, category: "Chinese", description: "Spicy stir-fried chicken with peanuts, vegetables, and chili peppers in a flavorful sauce." },
{ id: 34, name: "Chow Mein", price: 220, rating: 4.2, image: chinese2, category: "Chinese", description: "Stir-fried noodles with vegetables and a choice of protein in savory soy sauce." },
{ id: 35, name: "Fried Rice", price: 200, rating: 4.4, image: chinese3, category: "Chinese", description: "Wok-tossed rice with vegetables, egg, and seasoning, a comforting classic." },
{ id: 36, name: "Manchurian Balls", price: 250, rating: 4.3, image: chinese4, category: "Chinese", description: "Crispy vegetable balls dipped in a spicy and tangy Manchurian sauce." },
{ id: 37, name: "Spring Rolls", price: 180, rating: 4.1, image: chinese1, category: "Chinese", description: "Golden-fried rolls filled with vegetables, served with a sweet chili dip." },
{ id: 38, name: "Szechuan Chicken", price: 360, rating: 4.5, image: chinese2, category: "Chinese", description: "Bold and spicy chicken cooked with Szechuan peppercorns and garlic." },
{ id: 39, name: "Veg Hakka Noodles", price: 210, rating: 4.0, image: chinese3, category: "Chinese", description: "Delicious Indo-Chinese style noodles tossed with veggies and sauces." },
{ id: 40, name: "Hot and Sour Soup", price: 160, rating: 4.2, image: chinese4, category: "Chinese", description: "A tangy and spicy soup filled with vegetables and tofu, served hot." },
 
// veg food 
{ id: 41, name: "Paneer Butter Masala", price: 280, rating: 4.6, image: veg1, category: "Veg", description: "Cottage cheese cubes simmered in a creamy, buttery tomato gravy." },
{ id: 42, name: "Veg Biryani", price: 240, rating: 4.4, image: veg2, category: "Veg", description: "Fragrant basmati rice cooked with spices, vegetables, and herbs." },
{ id: 43, name: "Aloo Gobi", price: 180, rating: 4.1, image: veg3, category: "Veg", description: "Cauliflower and potatoes cooked with turmeric and Indian spices." },
{ id: 44, name: "Chole Bhature", price: 190, rating: 4.3, image: veg4, category: "Veg", description: "Spicy chickpeas served with fluffy fried bread, a North Indian favorite." },
{ id: 45, name: "Palak Paneer", price: 260, rating: 4.5, image: veg1, category: "Veg", description: "Cottage cheese cubes in a thick spinach gravy with aromatic spices." },
{ id: 46, name: "Rajma Chawal", price: 200, rating: 4.2, image: veg2, category: "Veg", description: "Red kidney beans in a flavorful curry served with steamed rice." },
{ id: 47, name: "Vegetable Kurma", price: 230, rating: 4.4, image: veg3, category: "Veg", description: "Mixed vegetables cooked in a creamy, coconut-based curry." },
{ id: 48, name: "Stuffed Paratha", price: 160, rating: 4.0, image: veg4, category: "Veg", description: "Wheat flatbread stuffed with spicy mashed potatoes and served with curd." },


// asian food
{ id: 49, name: "Thai Green Curry", price: 330, rating: 4.5, image: asian1, category: "Asian", description: "Spicy and fragrant curry with vegetables and coconut milk." },
{ id: 50, name: "Korean Bibimbap", price: 370, rating: 4.6, image: asian2, category: "Asian", description: "Mixed rice with vegetables, gochujang sauce, and fried egg on top." },
{ id: 51, name: "Vietnamese Pho", price: 300, rating: 4.3, image: asian3, category: "Asian", description: "A hearty noodle soup with herbs, spices, and sliced meat." },
{ id: 52, name: "Japanese Sushi Roll", price: 420, rating: 4.7, image: asian4, category: "Asian", description: "Sticky rice rolled with fresh vegetables and fish in seaweed wrap." },
{ id: 53, name: "Tofu Stir Fry", price: 260, rating: 4.2, image: asian1, category: "Asian", description: "Crispy tofu sautéed with fresh vegetables and Asian sauces." },
{ id: 54, name: "Sesame Chicken", price: 310, rating: 4.4, image: asian2, category: "Asian", description: "Tender chicken coated in sesame glaze, served with rice." },
{ id: 55, name: "Ramen Bowl", price: 350, rating: 4.5, image: asian3, category: "Asian", description: "Japanese-style noodles in a rich broth with toppings of your choice." },
{ id: 56, name: "Teriyaki Chicken", price: 370, rating: 4.6, image: asian4, category: "Asian", description: "Grilled chicken glazed with teriyaki sauce, served with steamed veggies." },

// indian food
{ id: 57, name: "Butter Chicken", price: 320, rating: 4.8, image: indian1, category: "Indian", description: "Chicken cooked in a creamy tomato-based gravy, rich in spices." },
{ id: 58, name: "Hyderabadi Biryani", price: 350, rating: 4.7, image: indian2, category: "Indian", description: "Aromatic rice layered with marinated chicken and slow-cooked to perfection." },
{ id: 59, name: "Dosa with Sambar", price: 150, rating: 4.2, image: indian3, category: "Indian", description: "Crispy rice crepe served with hot sambar and coconut chutney." },
{ id: 60, name: "Rogan Josh", price: 360, rating: 4.6, image: indian4, category: "Indian", description: "A traditional Kashmiri lamb curry with bold, rich flavors." },
{ id: 61, name: "Kofta Curry", price: 280, rating: 4.4, image: indian1, category: "Indian", description: "Vegetarian balls in creamy gravy made with aromatic spices and herbs." },
{ id: 62, name: "Paneer Tikka", price: 300, rating: 4.5, image: indian2, category: "Indian", description: "Grilled paneer cubes marinated with yogurt and spices." },
{ id: 63, name: "Malai Kofta", price: 290, rating: 4.3, image: indian3, category: "Indian", description: "Soft vegetable dumplings in a creamy cashew-based gravy." },
{ id: 64, name: "Chicken Korma", price: 330, rating: 4.4, image: indian4, category: "Indian", description: "A mild, creamy chicken curry infused with cardamom and cinnamon." },


// English food 
{ id: 65, name: "Fish and Chips", price: 310, rating: 4.4, image: english1, category: "English", description: "Battered fish fillets served with crispy golden fries and tartar sauce." },
{ id: 66, name: "Shepherd’s Pie", price: 280, rating: 4.3, image: english2, category: "English", description: "Minced meat cooked in gravy topped with mashed potatoes and baked." },
{ id: 67, name: "Full English Breakfast", price: 320, rating: 4.6, image: english3, category: "English", description: "Classic breakfast with eggs, sausage, beans, toast, and more." },
{ id: 68, name: "Roast Beef and Veg", price: 370, rating: 4.5, image: english4, category: "English", description: "Slow-roasted beef served with vegetables and Yorkshire pudding." },
{ id: 69, name: "Bangers and Mash", price: 260, rating: 4.2, image: english1, category: "English", description: "Sausages served with mashed potatoes and onion gravy." },
{ id: 70, name: "Steak and Kidney Pie", price: 330, rating: 4.4, image: english2, category: "English", description: "Flaky pie crust filled with a hearty steak and kidney filling." },
{ id: 71, name: "Scotch Egg", price: 210, rating: 4.0, image: english3, category: "English", description: "Boiled egg wrapped in sausage meat, coated in breadcrumbs, and fried." },
{ id: 72, name: "Cornish Pasty", price: 240, rating: 4.1, image: english4, category: "English", description: "Pastry filled with beef, potatoes, and onions, baked until golden." },


// american food

{ id: 73, name: "Mac and Cheese", price: 240, rating: 4.3, image: american1, category: "American", description: "Creamy macaroni and cheese baked to perfection." },
{ id: 74, name: "Buffalo Wings", price: 270, rating: 4.4, image: american2, category: "American", description: "Spicy chicken wings tossed in tangy buffalo sauce." },
{ id: 75, name: "Pulled Pork Sandwich", price: 330, rating: 4.5, image: american3, category: "American", description: "Slow-cooked pulled pork served in a bun with BBQ sauce." },
{ id: 76, name: "Corn Dog", price: 180, rating: 4.2, image: american4, category: "American", description: "Hot dog coated in cornmeal batter and deep-fried." },
{ id: 77, name: "Philly Cheesesteak", price: 360, rating: 4.6, image: american1, category: "American", description: "Grilled beef and melted cheese in a soft hoagie roll." },
{ id: 78, name: "Chicken Tenders", price: 260, rating: 4.3, image: american2, category: "American", description: "Crispy chicken strips served with honey mustard sauce." },
{ id: 79, name: "Sloppy Joe", price: 280, rating: 4.1, image: american3, category: "American", description: "Ground beef in a tangy sauce served in a hamburger bun." },
{ id: 80, name: "Apple Pie", price: 190, rating: 4.4, image: american4, category: "American", description: "Classic American dessert with spiced apple filling and flaky crust." },


// salad
{ id: 81, name: "Caesar Salad", price: 220, rating: 4.5, image: salad1, category: "Salad", description: "Classic salad with romaine lettuce, parmesan cheese, and croutons tossed in Caesar dressing." },
{ id: 82, name: "Greek Salad", price: 210, rating: 4.4, image: salad2, category: "Salad", description: "Fresh tomatoes, cucumbers, olives, and feta cheese in a light vinaigrette." },
{ id: 83, name: "Garden Salad", price: 180, rating: 4.2, image: salad3, category: "Salad", description: "Mixed greens with cucumber, tomato, onions, and carrots, served with dressing." },
{ id: 84, name: "Chickpea Salad", price: 200, rating: 4.3, image: salad4, category: "Salad", description: "Protein-rich salad with chickpeas, veggies, lemon juice, and herbs." },
{ id: 85, name: "Quinoa Salad", price: 230, rating: 4.5, image: salad1, category: "Salad", description: "Healthy mix of quinoa, veggies, and a lemon-garlic vinaigrette." },
{ id: 86, name: "Fruit Salad", price: 190, rating: 4.1, image: salad2, category: "Salad", description: "Colorful mix of fresh seasonal fruits served chilled." },
{ id: 87, name: "Pasta Salad", price: 210, rating: 4.3, image: salad3, category: "Salad", description: "Chilled pasta with veggies, olives, and creamy Italian dressing." },
{ id: 88, name: "Avocado Salad", price: 240, rating: 4.6, image: salad4, category: "Salad", description: "Creamy avocado slices with fresh greens, cherry tomatoes, and citrus dressing." },


// drinks 
{ id: 89, name: "Lemon Iced Tea", price: 130, rating: 4.2, image: drink1, category: "Drinks", description: "Refreshing black iced tea infused with lemon and mint." },
{ id: 90, name: "Mango Smoothie", price: 150, rating: 4.5, image: drink2, category: "Drinks", description: "Creamy mango blend with yogurt and honey." },
{ id: 91, name: "Cold Coffee", price: 160, rating: 4.4, image: drink3, category: "Drinks", description: "Chilled coffee with milk and ice, topped with cream." },
{ id: 92, name: "Fresh Lime Soda", price: 120, rating: 4.1, image: drink4, category: "Drinks", description: "Sparkling soda mixed with lime juice and a pinch of salt or sugar." },
{ id: 93, name: "Strawberry Milkshake", price: 170, rating: 4.6, image: drink1, category: "Drinks", description: "Thick shake made with fresh strawberries, milk, and ice cream." },
{ id: 94, name: "Masala Chaas", price: 110, rating: 4.3, image: drink2, category: "Drinks", description: "Spiced buttermilk with coriander and roasted cumin." },
{ id: 95, name: "Orange Juice", price: 140, rating: 4.2, image: drink3, category: "Drinks", description: "Freshly squeezed orange juice full of vitamin C." },
{ id: 96, name: "Virgin Mojito", price: 160, rating: 4.5, image: drink4, category: "Drinks", description: "Cool mix of mint, lemon, soda, and sugar syrup for a fizzy delight." },

// desserts
{ id: 97, name: "Chocolate Brownie", price: 180, rating: 4.7, image: dessert1, category: "Desserts", description: "Rich and fudgy chocolate brownie served warm with chocolate sauce." },
{ id: 98, name: "Gulab Jamun", price: 120, rating: 4.5, image: dessert2, category: "Desserts", description: "Soft fried dough balls soaked in aromatic sugar syrup." },
{ id: 99, name: "Vanilla Ice Cream", price: 100, rating: 4.3, image: dessert3, category: "Desserts", description: "Classic creamy vanilla ice cream scoop." },
{ id: 100, name: "Rasmalai", price: 140, rating: 4.6, image: dessert4, category: "Desserts", description: "Soft paneer balls soaked in saffron-flavored milk." },
{ id: 101, name: "Cheesecake", price: 200, rating: 4.8, image: dessert1, category: "Desserts", description: "Creamy cheesecake with a biscuit base, topped with berry compote." },
{ id: 102, name: "Kulfi", price: 130, rating: 4.4, image: dessert2, category: "Desserts", description: "Traditional Indian ice cream made with condensed milk and nuts." },
{ id: 103, name: "Chocolate Lava Cake", price: 190, rating: 4.7, image: dessert3, category: "Desserts", description: "Warm chocolate cake with a gooey molten center." },
{ id: 104, name: "Fruit Custard", price: 110, rating: 4.2, image: dessert4, category: "Desserts", description: "Chilled custard mixed with assorted seasonal fruits." },

  
];

export default foodData;
