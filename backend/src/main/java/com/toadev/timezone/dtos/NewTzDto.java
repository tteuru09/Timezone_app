package com.toadev.timezone.dtos;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class NewTzDto {
    @NotNull(message = "le label est obligatoire")

    String label;
    @NotNull(message = "le code du fuseau horaire est obligatoire")
    String zoneCode;
}
