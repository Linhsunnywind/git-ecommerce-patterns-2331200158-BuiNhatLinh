import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {

    const amount = orderDetails.productIds.length * 100; // giả sử mỗi sp 100$

    const inStock = this.inventoryService.checkStock(orderDetails.productIds);
    if (!inStock) return false;

    const paymentSuccess = this.paymentService.processPayment(orderDetails.userId, amount);
    if (!paymentSuccess) return false;

    const shippingResult = this.shippingService.arrangeShipping(orderDetails.userId, orderDetails.shippingInfo);
    if (!shippingResult) return false;

    console.log('[Checkout] Order placed successfully!');
    return true;
}
}

export { CheckoutFacade };
