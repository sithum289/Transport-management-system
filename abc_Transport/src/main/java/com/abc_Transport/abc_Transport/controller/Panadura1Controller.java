package com.abc_Transport.abc_Transport.controller;

import com.abc_Transport.abc_Transport.entity.Colombo1;
import com.abc_Transport.abc_Transport.entity.Panadura1;
import com.abc_Transport.abc_Transport.service.Panadura1Service;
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
public class Panadura1Controller {

    private final Panadura1Service panadura1Service;

    @PostMapping("/panadura1")
    public Panadura1 addpanadura1(@RequestBody Panadura1 panadura1){
        return panadura1Service.postpanadura1(panadura1);
    }

    @GetMapping("/panadura1")
    public List<Panadura1> getpanadura1(){
        return panadura1Service.getpanadura1();
    }

    @DeleteMapping("/panadura1/{id}")
    public ResponseEntity<?> deletepanadura1(@PathVariable Long id){
        try{
            panadura1Service.deletepanadura1(id);
            return new ResponseEntity<>("delete success", HttpStatus.OK);
        }catch (EntityNotFoundException e){
            return new ResponseEntity<>("delete fail", HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/panadura1/{id}")
    public ResponseEntity<?> getpanadura1(@PathVariable Long id){

        Panadura1 panadura1 = panadura1Service.getpanadura1findBYId(id);

        if(panadura1 == null){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Not found");
        }else {
            return ResponseEntity.ok(panadura1);
        }
        
    }

    @PatchMapping("/panadura1/{id}")
    public ResponseEntity<?> updatepanadura2(@PathVariable Long id, @RequestBody Panadura1 panadura1){
        Panadura1 updated = panadura1Service.updatepanadura1(id , panadura1);

        if(updated == null) return ResponseEntity.noContent().build();
        return ResponseEntity.ok(updated);
    }
}
