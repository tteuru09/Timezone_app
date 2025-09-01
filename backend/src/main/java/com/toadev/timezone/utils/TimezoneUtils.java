package com.toadev.timezone.utils;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeParseException;
import java.time.zone.ZoneRulesException;

public class TimezoneUtils {
    
    private TimezoneUtils() {
        // Classe utilitaire - constructeur privé
    }
    
    public static boolean isValidTimeZone(String zoneCode){
        if (zoneCode == null || zoneCode.trim().isEmpty()) {
            return false;
        }
        try {
            ZoneId.of(zoneCode);
            return true;
        } catch (ZoneRulesException e) {
            return false;
        }
    }

    public static LocalDateTime ValidDatetime(String datetime){
        if (datetime == null || datetime.trim().isEmpty()) {
            return null;
        }
        try {
            return LocalDateTime.parse(datetime);
        } catch (DateTimeParseException e) {
            return null;
        }
    }
}
