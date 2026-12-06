type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

function validateOrder(order: Order): string | null {
  if (!order.name || order.name.trim() === "") {
    return "название не может быть пустым";
  }
  if (typeof order.price !== "number" || isNaN(order.price) || !isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? 300 : 0;
  const urgentCost = order.urgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgentCost;

  return {
    subtotal,
    deliveryCost,
    urgentCost,
    total
  };
}

function printOrder(order: Order): void {
  const error = validateOrder(order);
  
  if (error) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }

  const calc = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${calc.subtotal} | доставка: ${calc.deliveryCost} | срочность: ${calc.urgentCost} | итого: ${calc.total}`
  );
}

//Проверка
const order1: Order = {
  name: "Набор стикеров",
  price: 250,
  quantity: 4,
  delivery: "pickup",
  urgent: false
};

const order2: Order = {
  name: "Футболка",
  price: 1200,
  quantity: 2,
  delivery: "courier",
  urgent: true
};

const order3: Order = {
  name: "Значок",
  price: 150,
  quantity: 0,
  delivery: "pickup",
  urgent: false
};

const order4: Order = {
  name: "Плакат",
  price: -100,
  quantity: 1,
  delivery: "courier",
  urgent: false
};

printOrder(order1);
printOrder(order2);
printOrder(order3);
printOrder(order4);
