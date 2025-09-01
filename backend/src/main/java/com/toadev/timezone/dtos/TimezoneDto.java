package com.toadev.timezone.dtos;

import lombok.AllArgsConstructor;
import lombok.Getter;

@AllArgsConstructor
@Getter
public class TimezoneDto {
    private Long id;
    private String zoneCode;
    private String label;
}
