import BookingFlowHeader from "@/components/booking/flow/BookingFlowHeader";
import BookingSteps from "@/components/booking/flow/BookingSteps";
import BookingRouteGuard from "@/components/booking/flow/BookingRouteGuard";
import CartPanel from "@/components/booking/cart/CartPanel";
import MobileCartBar from "@/components/booking/cart/MobileCartBar";
import styles from "./layout.module.css";

export const metadata = {
  title: "Book an appointment",
};

/** Shell shared by every booking step: header, breadcrumb, step content and cart. */
export default function BookingsLayout({ children }) {
  return (
    <main className={`container ${styles.page}`}>
      <BookingRouteGuard />

      <section className={styles.section}>
        <BookingFlowHeader />
        <BookingSteps />

        <div className={styles.columns}>
          <div className={styles.stepContent}>{children}</div>

          <div className={styles.mobileCart}>
            <MobileCartBar />
          </div>

          <aside className={styles.cartColumn}>
            <CartPanel />
          </aside>
        </div>
      </section>
    </main>
  );
}
