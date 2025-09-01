package com.toadev.timezone.controllers;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.toadev.timezone.dtos.NewTzDto;
import com.toadev.timezone.entities.Timezone;
import com.toadev.timezone.repositories.TimezoneRepository;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class TimezoneControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private TimezoneRepository timezoneRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private Timezone testTimezone;

    @BeforeEach
    void setUp() {
        timezoneRepository.deleteAll();

        // Créer un fuseau horaire de test
        testTimezone = new Timezone();
        testTimezone.setZoneCode("Europe/Paris");
        testTimezone.setLabel("Heure de Paris");
        testTimezone = timezoneRepository.save(testTimezone);
    }

    @Test
    void testGetAllTimezones() throws Exception {
        mockMvc.perform(get("/api/timezone"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].id", is(testTimezone.getId().intValue())))
                .andExpect(jsonPath("$[0].zoneCode", is("Europe/Paris")))
                .andExpect(jsonPath("$[0].label", is("Heure de Paris")));
    }

    @Test
    void testGetTimezoneById_Success() throws Exception {
        mockMvc.perform(get("/api/timezone/{id}", testTimezone.getId()))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.id", is(testTimezone.getId().intValue())))
                .andExpect(jsonPath("$.zoneCode", is("Europe/Paris")))
                .andExpect(jsonPath("$.label", is("Heure de Paris")));
    }

    @Test
    void testGetTimezoneById_NotFound() throws Exception {
        mockMvc.perform(get("/api/timezone/{id}", 999L))
                .andExpect(status().isNotFound());
    }

    @Test
    void testCreateTimezone_Success() throws Exception {
        NewTzDto newTimezone = new NewTzDto("Heure de Tokyo", "Asia/Tokyo");

        mockMvc.perform(post("/api/timezone")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newTimezone)))
                .andExpect(status().isCreated())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.zoneCode", is("Asia/Tokyo")))
                .andExpect(jsonPath("$.label", is("Heure de Tokyo")))
                .andExpect(jsonPath("$.id", notNullValue()));
    }

    @Test
    void testCreateTimezone_InvalidZoneCode() throws Exception {
        NewTzDto newTimezone = new NewTzDto("Fuseau invalide", "Invalid/Zone");

        mockMvc.perform(post("/api/timezone")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newTimezone)))
                .andExpect(status().isBadRequest())
                .andExpect(content().string("Fuseau horaire invalide"));
    }

    @Test
    void testCreateTimezone_ValidationError() throws Exception {
        NewTzDto newTimezone = new NewTzDto(null, null);

        mockMvc.perform(post("/api/timezone")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newTimezone)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testUpdateTimezone_Success() throws Exception {
        NewTzDto updateData = new NewTzDto("Heure de Londres", "Europe/London");

        mockMvc.perform(put("/api/timezone/{id}", testTimezone.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateData)))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.id", is(testTimezone.getId().intValue())))
                .andExpect(jsonPath("$.zoneCode", is("Europe/London")))
                .andExpect(jsonPath("$.label", is("Heure de Londres")));
    }

    @Test
    void testUpdateTimezone_NotFound() throws Exception {
        NewTzDto updateData = new NewTzDto("Heure de Londres", "Europe/London");

        mockMvc.perform(put("/api/timezone/{id}", 999L)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateData)))
                .andExpect(status().isNotFound());
    }

    @Test
    void testUpdateTimezone_InvalidZoneCode() throws Exception {
        NewTzDto updateData = new NewTzDto("Fuseau invalide", "Invalid/Zone");

        mockMvc.perform(put("/api/timezone/{id}", testTimezone.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateData)))
                .andExpect(status().isBadRequest())
                .andExpect(content().string("Fuseau horaire invalide"));
    }

    @Test
    void testDeleteTimezone_Success() throws Exception {
        mockMvc.perform(delete("/api/timezone/{id}", testTimezone.getId()))
                .andExpect(status().isNoContent());
    }

    @Test
    void testDeleteTimezone_NotFound() throws Exception {
        mockMvc.perform(delete("/api/timezone/{id}", 999L))
                .andExpect(status().isNotFound());
    }

    @Test
    void testConvertTimezone_Success() throws Exception {
        mockMvc.perform(get("/api/timezone/convert")
                        .param("date_time", "2024-01-15T14:30:00")
                        .param("zone_code", "Europe/Paris"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].label", is("Heure de Paris")))
                .andExpect(jsonPath("$[0].zoneCode", is("Europe/Paris")))
                .andExpect(jsonPath("$[0].date", notNullValue()))
                .andExpect(jsonPath("$[0].time", notNullValue()));
    }

    @Test
    void testConvertTimezone_InvalidDateTime() throws Exception {
        mockMvc.perform(get("/api/timezone/convert")
                        .param("date_time", "invalid-date")
                        .param("zone_code", "Europe/Paris"))
                .andExpect(status().isBadRequest())
                .andExpect(content().string("Les paramètres ne sont pas valides"));
    }

    @Test
    void testConvertTimezone_InvalidZoneCode() throws Exception {
        mockMvc.perform(get("/api/timezone/convert")
                        .param("date_time", "2024-01-15 14:30:00")
                        .param("zone_code", "Invalid/Zone"))
                .andExpect(status().isBadRequest())
                .andExpect(content().string("Les paramètres ne sont pas valides"));
    }

    @Test
    void testConvertTimezone_EmptyDatabase() throws Exception {
        timezoneRepository.deleteAll();

        mockMvc.perform(get("/api/timezone/convert")
                        .param("date_time", "2024-01-15 14:30:00")
                        .param("zone_code", "Europe/Paris"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }
}
