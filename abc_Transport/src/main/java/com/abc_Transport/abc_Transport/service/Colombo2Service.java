package com.abc_Transport.abc_Transport.service;

import com.abc_Transport.abc_Transport.entity.Colombo1;
import com.abc_Transport.abc_Transport.entity.Colombo2;
import com.abc_Transport.abc_Transport.repository.Colombo2Repository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class Colombo2Service {

    private final Colombo2Repository colombo2Repository;

    public Colombo2 postcolombo2(Colombo2 colombo2){
        return colombo2Repository.save(colombo2);
    }

    public List<Colombo2> getcolombo2(){
        return colombo2Repository.findAll();
    }

    public void deletecolombo2(Long id){
        if(!colombo2Repository.existsById(id)){
            throw new EntityNotFoundException("booking not found");
        }

        colombo2Repository.deleteById(id);
    }

    public Colombo2 updatecolombo2(Long id, Colombo2 colombo2){
        Optional<Colombo2> optional = colombo2Repository.findById(id);

        if (optional.isPresent()) {
            Colombo2 existing = optional.get();

            existing.setName(colombo2.getName());
            existing.setId_num(colombo2.getId_num());
            existing.setEmail(colombo2.getEmail());
            existing.setPhone(colombo2.getPhone());
            existing.setQua_of_seats(colombo2.getQua_of_seats());

            return colombo2Repository.save(existing);
        }
        return null;
    }


    public Colombo2  getcolombo2findBYId(Long id){
        return colombo2Repository.findById(id).orElse(null);
    }


}


