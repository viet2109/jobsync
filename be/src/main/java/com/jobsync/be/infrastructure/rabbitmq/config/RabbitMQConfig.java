package com.jobsync.be.infrastructure.rabbitmq.config;

import org.springframework.amqp.core.*;
import org.springframework.amqp.rabbit.annotation.EnableRabbit;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import static com.jobsync.be.infrastructure.rabbitmq.constant.RabbitMQConstant.*;

@EnableRabbit
@Configuration
public class RabbitMQConfig {

    @Bean
    public TopicExchange jobsyncExchange() {
        return new TopicExchange(EXCHANGE);
    }

    @Bean
    public TopicExchange deadLetterExchange() {
        return new TopicExchange(DLX);
    }

    // ── application.submitted ────────────────────────────────────────────

    @Bean
    public Queue notificationApplicationSubmittedQueue() {
        return QueueBuilder.durable(QUEUE_NOTIFICATION_APPLICATION_SUBMITTED)
                .withArgument("x-dead-letter-exchange", DLX)
                .build();
    }

    @Bean
    public Binding notificationApplicationSubmittedBinding() {
        return BindingBuilder.bind(notificationApplicationSubmittedQueue())
                .to(jobsyncExchange())
                .with(ROUTING_KEY_APPLICATION_SUBMITTED);
    }

    @Bean
    public Queue matchingApplicationSubmittedQueue() {
        return QueueBuilder.durable(QUEUE_MATCHING_APPLICATION_SUBMITTED)
                .withArgument("x-dead-letter-exchange", DLX)
                .build();
    }

    @Bean
    public Binding matchingApplicationSubmittedBinding() {
        return BindingBuilder.bind(matchingApplicationSubmittedQueue())
                .to(jobsyncExchange())
                .with(ROUTING_KEY_APPLICATION_SUBMITTED);
    }

    // ── job.created ───────────────────────────────────────────────────────

    @Bean
    public Queue searchJobCreatedQueue() {
        return QueueBuilder.durable(QUEUE_SEARCH_JOB_CREATED)
                .withArgument("x-dead-letter-exchange", DLX)
                .build();
    }

    @Bean
    public Binding searchJobCreatedBinding() {
        return BindingBuilder.bind(searchJobCreatedQueue())
                .to(jobsyncExchange())
                .with(ROUTING_KEY_JOB_CREATED);
    }

    // ── account.status-changed ──────────────────────────────────────────

    @Bean
    public Queue authAccountStatusChangedQueue() {
        return QueueBuilder.durable(QUEUE_AUTH_ACCOUNT_STATUS_CHANGED)
                .withArgument("x-dead-letter-exchange", DLX)
                .build();
    }

    @Bean
    public Binding authAccountStatusChangedBinding() {
        return BindingBuilder.bind(authAccountStatusChangedQueue())
                .to(jobsyncExchange())
                .with(ROUTING_KEY_ACCOUNT_STATUS_CHANGED);
    }

    // ── user.reset-password ──────────────────────────────────────────
    @Bean
    public Queue notificationPasswordResetRequestedQueue() {
        return QueueBuilder.durable(QUEUE_NOTIFICATION_PASSWORD_RESET_REQUESTED)
                .withArgument("x-dead-letter-exchange", DLX)
                .build();
    }

    @Bean
    public Binding notificationPasswordResetRequestedBinding() {
        return BindingBuilder.bind(notificationPasswordResetRequestedQueue())
                .to(jobsyncExchange())
                .with(ROUTING_KEY_PASSWORD_RESET_REQUESTED);
    }

    // ── cv.uploaded ───────────────────────────────────────────────────────

    @Bean
    public Queue cvParseRequestedQueue() {
        return QueueBuilder.durable(QUEUE_CV_PARSE_REQUESTED)
                .withArgument("x-dead-letter-exchange", DLX)
                .build();
    }

    @Bean
    public Binding cvParseRequestedBinding() {
        return BindingBuilder.bind(cvParseRequestedQueue())
                .to(jobsyncExchange())
                .with(ROUTING_KEY_CV_UPLOADED);
    }

    // ── user.registered -> gửi email xác thực ───────────────────────────

    @Bean
    public Queue notificationEmailVerificationRequestedQueue() {
        return QueueBuilder.durable(QUEUE_NOTIFICATION_EMAIL_VERIFICATION_REQUESTED)
                .withArgument("x-dead-letter-exchange", DLX)
                .build();
    }

    @Bean
    public Binding notificationEmailVerificationRequestedBinding() {
        return BindingBuilder.bind(notificationEmailVerificationRequestedQueue())
                .to(jobsyncExchange())
                .with(ROUTING_KEY_USER_REGISTERED);
    }

    // ── Dead Letter Queue — chứa message lỗi sau khi retry hết ──────────

    @Bean
    public Queue deadLetterQueue() {
        return QueueBuilder.durable(DLQ).build();
    }

    @Bean
    public Binding deadLetterBinding() {
        return BindingBuilder.bind(deadLetterQueue())
                .to(deadLetterExchange())
                .with("#");   // nhận mọi routing key bị reject
    }

    // ── serialize JSON, không dùng Java serialization mặc định ──────────

    @Bean
    public JacksonJsonMessageConverter jsonMessageConverter() {
        return new JacksonJsonMessageConverter();
    }

    @Bean
    public RabbitTemplate rabbitTemplate(ConnectionFactory connectionFactory,
                                         JacksonJsonMessageConverter converter) {
        RabbitTemplate template = new RabbitTemplate(connectionFactory);
        template.setMessageConverter(converter);
        return template;
    }

    /**
     * Bean tên đúng "rabbitListenerContainerFactory" -> Spring Boot tự dùng làm factory
     * mặc định cho MỌI @RabbitListener trong app. Retry 3 lần (backoff 1s->2s->4s, cap 10s)
     * trước khi reject hẳn -> rơi vào DLX -> DLQ.
     */
//    @Bean
//    public SimpleRabbitListenerContainerFactory rabbitListenerContainerFactory(
//            ConnectionFactory connectionFactory,
//            JacksonJsonMessageConverter converter) {
//
//        SimpleRabbitListenerContainerFactory factory = new SimpleRabbitListenerContainerFactory();
//        factory.setConnectionFactory(connectionFactory);
//        factory.setMessageConverter(converter);
//        factory.setAdviceChain(RetryInterceptorBuilder.stateless()
//                .maxAttempts(3)
//                .backOffOptions(1000, 2.0, 10000)
//                .recoverer(new RejectAndDontRequeueRecoverer())
//                .build());
//
//        return factory;
//    }
}