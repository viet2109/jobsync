package com.jobsync.be.infrastructure.rabbitmq.publisher;

import com.jobsync.be.infrastructure.rabbitmq.constant.RabbitMQConstant;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

// Publisher DÙNG CHUNG cho mọi module — module chỉ cần biết routing key,
// KHÔNG cần biết ai đang consume (đúng Rule 1: publish không phụ thuộc consumer)
@Component
@RequiredArgsConstructor
public class EventPublisher {

    private final RabbitTemplate rabbitTemplate;

    public void publish(String routingKey, Object event) {
        rabbitTemplate.convertAndSend(RabbitMQConstant.EXCHANGE, routingKey, event);
    }
}