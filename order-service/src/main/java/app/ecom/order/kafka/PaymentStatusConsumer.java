package app.ecom.order.kafka;

import app.ecom.order.dto.PaymentEvent;
import app.ecom.order.entity.Order;
import app.ecom.order.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class PaymentStatusConsumer {

    @Autowired
    private OrderRepository orderRepository;

    @KafkaListener(topics = "payment-status", groupId = "order-group")
    public void consume(PaymentEvent event) {

        System.out.println("Received payment status: " + event.getStatus());

        Order order = orderRepository.findById(event.getOrderId()).orElseThrow();

        if ("SUCCESS".equals(event.getStatus())) {
            order.setStatus("PLACED");
        } else {
            order.setStatus("CANCELLED");
        }

        orderRepository.save(order);
    }
}