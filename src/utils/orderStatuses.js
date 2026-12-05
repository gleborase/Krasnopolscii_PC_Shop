import { getOrderStatus } from "./filterOrders";

const ORDER_STATUSES = ["В обработке", "Ожидает оплаты", "Выполнен"];

export const STATUS_STYLES = {
  "Выполнен": "bg-emerald-500/20 text-emerald-300",
  "В обработке": "bg-sky-500/20 text-sky-300",
  "Ожидает оплаты": "bg-amber-500/20 text-amber-300",
};

export function getStatusChoices(order) {
  const current = getOrderStatus(order);

  return ORDER_STATUSES.includes(current)
    ? ORDER_STATUSES
    : [current, ...ORDER_STATUSES];
}
