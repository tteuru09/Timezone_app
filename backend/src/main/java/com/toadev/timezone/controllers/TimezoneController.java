package com.toadev.timezone.controllers;

import java.net.URI;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.toadev.timezone.dtos.NewTzDto;
import com.toadev.timezone.dtos.TimezoneDto;
import com.toadev.timezone.mappers.TimezoneMapper;
import com.toadev.timezone.repositories.TimezoneRepository;
import com.toadev.timezone.utils.TimezoneUtils;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@RequestMapping("/api/timezone")
public class TimezoneController {
    private final TimezoneMapper timezoneMapper;
    private final TimezoneRepository timezoneRepository;

    @GetMapping
    public ResponseEntity<Iterable<TimezoneDto>> getAllTimezones() {
        return ResponseEntity.ok(timezoneRepository.findAll().stream()
                .sorted((a, b) -> b.getId().compareTo(a.getId()))
                .map(timezoneMapper::toDto)
                .toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TimezoneDto> getTimezoneById(@PathVariable Long id) {
        var tz = timezoneRepository.findById(id).orElse(null);
        if (tz == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(timezoneMapper.toDto(tz));
    }

    @PostMapping
    public ResponseEntity<Object> createTz(@Valid @RequestBody NewTzDto request) {
        if(!TimezoneUtils.isValidTimeZone(request.getZoneCode())){
            return ResponseEntity.badRequest().body("Fuseau horaire invalide");
        }

        var timezone = timezoneMapper.toEntity(request);
        timezoneRepository.save(timezone);


        return ResponseEntity.created(URI.create("/api/timezone")).body(timezoneMapper.toDto(timezone));
    }

    @PutMapping("/{id}")
    public  ResponseEntity<Object> updateTz(@PathVariable Long id, @Valid @RequestBody NewTzDto request) {
        if(!TimezoneUtils.isValidTimeZone(request.getZoneCode())){
            return ResponseEntity.badRequest().body("Fuseau horaire invalide");
        }

        var timezone = timezoneRepository.findById(id).orElse(null);
        if(timezone == null) {
            return ResponseEntity.notFound().build();
        }



        timezoneMapper.update(request,timezone);

        System.out.println(timezone);

        timezoneRepository.save(timezone);
        return ResponseEntity.ok(timezoneMapper.toDto(timezone));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> deleteTz(@PathVariable Long id) {
        var timezone = timezoneRepository.findById(id);
        if(timezone.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        timezoneRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/convert")
    public ResponseEntity<Object> convert(@RequestParam String date_time, @RequestParam String zone_code) {
        var allTzs = timezoneRepository.findAll();
        if(allTzs.isEmpty()) {
            return ResponseEntity.ok(allTzs);
        }
        LocalDateTime local_time = TimezoneUtils.ValidDatetime(date_time);
        if(local_time == null || !TimezoneUtils.isValidTimeZone(zone_code)) {
            return ResponseEntity.badRequest().body("Les paramètres ne sont pas valides");
        }
        ZonedDateTime zone_time = local_time.atZone(ZoneId.of(zone_code));

        return ResponseEntity.ok(allTzs.stream()
                .map(zone -> Map.of(
                        "label",zone.getLabel(),
                        "zoneCode",zone.getZoneCode(),
                        "date", zone_time.withZoneSameInstant(ZoneId.of(zone.getZoneCode()))
                                .format(DateTimeFormatter.ofPattern("dd/MM/yyyy")),
                        "time", zone_time.withZoneSameInstant(ZoneId.of(zone.getZoneCode()))
                                .format(DateTimeFormatter.ofPattern("HH:mm"))
                ))
        .collect(Collectors.toList()));
    }


}
