package com.toadev.timezone.mappers;

import com.toadev.timezone.dtos.NewTzDto;
import com.toadev.timezone.dtos.TimezoneDto;
import com.toadev.timezone.entities.Timezone;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface TimezoneMapper {
    TimezoneDto toDto(Timezone timezone);
    Timezone toEntity(NewTzDto request);
    void update(NewTzDto request, @MappingTarget Timezone timezone);

}
