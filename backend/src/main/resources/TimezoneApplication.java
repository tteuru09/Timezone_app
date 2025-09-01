package com.toadev.timezone;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;

@SpringBootApplication
@EntityScan("com.toadev.timezone.entities")
public class TimezoneApplication {

    public static void main(String[] args) {
        SpringApplication.run(TimezoneApplication.class, args);
    }

}
