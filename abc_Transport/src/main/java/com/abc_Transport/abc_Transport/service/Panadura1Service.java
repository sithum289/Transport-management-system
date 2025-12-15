package com.abc_Transport.abc_Transport.service;

import com.abc_Transport.abc_Transport.entity.Colombo1;
import com.abc_Transport.abc_Transport.entity.Panadura1;
import com.abc_Transport.abc_Transport.repository.Panadura1Repository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class Panadura1Service {

    private final Panadura1Repository panadura1Repository;

    public Panadura1 postpanadura1(Panadura1 panadura1){
        return panadura1Repository.save(panadura1);
    }

    public List<Panadura1> getpanadura1(){
        return panadura1Repository.findAll();
    }

    public void deletepanadura1(Long id){
        if(!panadura1Repository.existsById(id)){
            throw new EntityNotFoundException("booking not found");
        }

        panadura1Repository.deleteById(id);
    }

   public Panadura1 updatepanadura1(Long id, Panadura1 panadura1){
        Optional<Panadura1> panadura1Optional = panadura1Repository.findById(id);

        if(panadura1Optional.isPresent()){

            Panadura1 existing =  panadura1Optional.get();

            existing.setName(panadura1.getName());
            existing.setId_num(panadura1.getId_num());
            existing.setEmail(panadura1.getEmail());
            existing.setPhone(panadura1.getPhone());
            existing.setQua_of_seats(panadura1.getQua_of_seats());

           return panadura1Repository.save(existing);
        }
        return null;
   }

   public Panadura1 getpanadura1findBYId(Long id){
        return panadura1Repository.findById(id).orElse(null);
   }
}
