package com.jobsync.be.infrastructure.email;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import java.util.Map;

@Component
@RequiredArgsConstructor
public class TemplateRenderer {

    private final TemplateEngine templateEngine;

    public String render(EmailTemplate template, Map<String, Object> variables) {
        Context templateContext = new Context();
        templateContext.setVariables(variables);
        String contextHtml = templateEngine.process("email/" + template.getTemplateName(), templateContext);

        Context context = new Context();
        context.setVariable("content", contextHtml);
        return templateEngine.process("email/layout", context);
    }
}