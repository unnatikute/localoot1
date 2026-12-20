package com.localoot.localoot.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import com.localoot.localoot.service.EmailService;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${app.email.from}")
    private String from;

<<<<<<< HEAD
  public void sendMail(String to, String subject, String body) {
    try {
        System.out.println("📤 Trying to send email to: " + to);
=======
    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void send(String to, String subject, String body) {
        if (to == null || to.isBlank())
            return;

        if (!emailEnabled) {
            System.out.println("[EMAIL_DISABLED] To=" + to + " Subject=" + subject + "\n" + body);
            return;
        }
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(from);
        message.setTo(to);
        message.setSubject(subject);
        message.setText(body);

        mailSender.send(message);

        System.out.println("✅ Email sent from Spring Boot");
    } catch (Exception e) {
        System.out.println("❌ EMAIL FAILED: " + e.getMessage());
        e.printStackTrace();
    }
}
<<<<<<< HEAD
    
}
=======
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2
