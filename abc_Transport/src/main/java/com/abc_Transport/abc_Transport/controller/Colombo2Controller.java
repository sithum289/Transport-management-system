package com.abc_Transport.abc_Transport.controller;

import com.abc_Transport.abc_Transport.entity.Colombo1;
import com.abc_Transport.abc_Transport.entity.Colombo2;
import com.abc_Transport.abc_Transport.service.Colombo2Service;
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
public class Colombo2Controller {

    private final Colombo2Service colombo2Service;

    @PostMapping("/colombo2")
    public Colombo2 addcolombo2(@RequestBody Colombo2 colombo2){
        return colombo2Service.postcolombo2(colombo2);
    }

    @GetMapping("/colombo2")
    public List<Colombo2> getcolombo2(){
        return colombo2Service.getcolombo2();
    }

    @DeleteMapping("/colombo2/{id}")
    public ResponseEntity<?> deletecolombo2(@PathVariable Long id){
       try{
           colombo2Service.deletecolombo2(id);
          return new  ResponseEntity<>("delete success", HttpStatus.OK);
       }catch(EntityNotFoundException e){
           return new ResponseEntity<>("delete fail", HttpStatus.NOT_FOUND);
       }
    }

    @GetMapping("/colombo2/{id}")
    public ResponseEntity<?> getcolombo2(@PathVariable Long id){

        Colombo2 colombo2 = colombo2Service.getcolombo2findBYId(id);

        if(colombo2 != null){
            return ResponseEntity.ok(colombo2);
        }else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("colombo2 not found");
        }
    }

    @PatchMapping("/colombo2/{id}")
    public ResponseEntity<?>  updatecolombo2(@PathVariable Long id, @RequestBody Colombo2 colombo2){
        Colombo2 updated = colombo2Service.updatecolombo2(id, colombo2);

        if(updated == null) return ResponseEntity.noContent().build();
        return ResponseEntity.ok(updated);
    }
}
