package com.abc_Transport.abc_Transport.service;

import com.abc_Transport.abc_Transport.entity.Panadura1;
import com.abc_Transport.abc_Transport.entity.Panadura2;
import com.abc_Transport.abc_Transport.repository.Panadura2Repository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class Panadura2Service {

    private final Panadura2Repository panadura2Repository;

    public Panadura2 postpanadura2(Panadura2 panadura2){
        return panadura2Repository.save(panadura2);
    }

    public List<Panadura2> getpanadura2(){
        return panadura2Repository.findAll();
    }

    public void deletepanadura2(Long id){
        if(!panadura2Repository.existsById(id)){
            throw new EntityNotFoundException("Booking not found");
        }

        panadura2Repository.deleteById(id);
    }

    public Panadura2 updatepanadura2(Long id, Panadura2 panadura2){
        Optional<Panadura2> optionalPanadura2 = panadura2Repository.findById(id);

        if(optionalPanadura2.isPresent()){

            Panadura2 existing = optionalPanadura2.get();

            existing.setName(panadura2.getName());
            existing.setId_num(panadura2.getId_num());
            existing.setEmail(panadura2.getEmail());
            existing.setPhone(panadura2.getPhone());
            existing.setQua_of_seats(panadura2.getQua_of_seats());

            return panadura2Repository.save(existing);
        }
        return null;
    }

    public Panadura2 getpanadura2byId(Long id){
        return panadura2Repository.findById(id).orElse(null);
    }
}
