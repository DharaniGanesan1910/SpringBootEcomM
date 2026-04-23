package app.ecom.payment_service.kafka;

import app.ecom.payment_service.dto.PaymentEvent;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class PaymentProducer {

    @Autowired
    private KafkaTemplate<String, PaymentEvent> kafkaTemplate;

    public void sendPaymentStatus(PaymentEvent event) {
        kafkaTemplate.send("payment-status",
                event.getOrderId().toString(),
                event);

        System.out.println("Payment sent: " + event.getStatus());
    }
}