package com.abc_Transport.abc_Transport.service;

import com.abc_Transport.abc_Transport.entity.Colombo1;
import com.abc_Transport.abc_Transport.entity.Colombo2;
import com.abc_Transport.abc_Transport.repository.Colombo1Repository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class Colombo1Service {

    private final Colombo1Repository colombo1Repository;

    public Colombo1 postcolombo1(Colombo1 colombo1){
        return colombo1Repository.save(colombo1);
    }

    public List<Colombo1> getcolombo1(){
        return colombo1Repository.findAll();
    }


    public void deletecolombo1(Long id ){
        if(!colombo1Repository.existsById(id)){
            throw new EntityNotFoundException("booking not found");
        }

        colombo1Repository.deleteById(id);
    }

    public Colombo1 updatecolombo1(Long id, Colombo1 colombo1){
        Optional<Colombo1> optional = colombo1Repository.findById(id);

        if(optional.isPresent()){
            Colombo1 existing = optional.get();

            existing.setName(colombo1.getName());
            existing.setId_num(colombo1.getId_num());
            existing.setEmail(colombo1.getEmail());
            existing.setPhone(colombo1.getPhone());
            existing.setQua_of_seats(colombo1.getQua_of_seats());

            return colombo1Repository.save(existing);
        }

        return null;
    }

    public Colombo1 getColombo1ById(Long id) {
        return colombo1Repository.findById(id).orElse(null);
    }


}
