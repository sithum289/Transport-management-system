package com.abc_Transport.abc_Transport.controller;

import com.abc_Transport.abc_Transport.entity.Colombo1;
import com.abc_Transport.abc_Transport.service.Colombo1Service;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class Colombo1Controller {

    private final Colombo1Service colombo1Service;

    @PostMapping("/colombo1")
   public Colombo1 addcolombo1(@RequestBody Colombo1 colombo1){
        return colombo1Service.postcolombo1(colombo1);
    }

    @GetMapping("/colombo1")
    public List<Colombo1> getcolombo1(){
        return colombo1Service.getcolombo1();
    }

    @DeleteMapping("/colombo1/{id}")
    public ResponseEntity<?> deletecolombo1(@PathVariable Long id){
        try{
            colombo1Service.deletecolombo1(id);
            return new ResponseEntity<>("delete success", HttpStatus.OK);
        }catch(EntityNotFoundException e){
            return new ResponseEntity<>("delete fail", HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/colombo1/{id}")
    public ResponseEntity<?> getColombo1ById(@PathVariable Long id) {
        Colombo1 colombo1 = colombo1Service.getColombo1ById(id);

        if (colombo1 != null) {
            return ResponseEntity.ok(colombo1);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Booking not found");
        }
    }


    @PatchMapping("/colombo1/{id}")
    public ResponseEntity<?> updatecolombo1(@PathVariable Long id, @RequestBody Colombo1 colombo1){
        Colombo1 updated = colombo1Service.updatecolombo1(id, colombo1);

        if(updated == null) return ResponseEntity.noContent().build();

        return ResponseEntity.ok(updated);
    }

}
