package app.ecom.payment_service.kafka;

import app.ecom.payment_service.dto.OrderEvent;
import app.ecom.payment_service.dto.PaymentEvent;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class OrderConsumer {

    @Autowired
    private PaymentProducer paymentProducer;

    @KafkaListener(topics = "order-created", groupId = "payment-group")
    public void consume(OrderEvent event) {

        System.out.println("Received order: " + event.getOrderId());

        boolean success = true; // simulate payment

        PaymentEvent paymentEvent =
                new PaymentEvent(event.getOrderId(),
                        success ? "SUCCESS" : "FAILED");

        paymentProducer.sendPaymentStatus(paymentEvent);
    }
}
