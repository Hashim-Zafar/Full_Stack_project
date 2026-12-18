"use client";

import { Trash2 } from "lucide-react";
import IconButton from "@/components/ui/IconButton/IconButton";
import { formatPrice } from "@/helpers/format";
import { useCartStore } from "@/store/cart.store";
import styles from "./Cart.module.css";

export default function CartItem({ item }) {
  const removeService = useCartStore((state) => state.removeService);

  return (
    <div className={styles.item}>
      <div className={styles.itemInfo}>
        <h4 className={styles.itemTitle}>{item.name}</h4>
        <p className={styles.itemTime}>{item.time} mins</p>
      </div>

      <div className={styles.itemActions}>
        <p className={styles.itemPrice}>{formatPrice(item.price)}</p>
        <IconButton
          label={`Remove ${item.name} from cart`}
          size="sm"
          variant="surface"
          onClick={() => removeService(item.id)}
        >
          <Trash2 className={styles.removeIcon} />
        </IconButton>
      </div>
    </div>
  );
}
