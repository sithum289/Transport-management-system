package com.abc_Transport.abc_Transport.controller;

import com.abc_Transport.abc_Transport.entity.Panadura1;
import com.abc_Transport.abc_Transport.entity.Panadura2;
import com.abc_Transport.abc_Transport.service.Panadura2Service;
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
public class Panadura2Controller {

    private final Panadura2Service panadura2Service;

    @PostMapping("/panadura2")
    public Panadura2 addpanadura2(@RequestBody Panadura2 panadura2){
        return panadura2Service.postpanadura2(panadura2);
    }

    @GetMapping("/panadura2")
    public List<Panadura2> getpanadura2(){
        return panadura2Service.getpanadura2();
    }

    @DeleteMapping("/panadura2/{id}")
    public ResponseEntity<?> deletepanadura2(@PathVariable Long id){
        try{
            panadura2Service.deletepanadura2(id);
            return new ResponseEntity<>("delete success", HttpStatus.OK);
        }catch (EntityNotFoundException e){
            return new ResponseEntity<>("delete fail", HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/panadura2/{id}")
    public ResponseEntity<?> getpanadura2(@PathVariable Long id){
        Panadura2 panadura2 = panadura2Service.getpanadura2byId(id);

        if(panadura2 == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Not found");
        }else {
            return ResponseEntity.ok(panadura2);
        }
    }

    @PatchMapping("/panadura2/{id}")
    public ResponseEntity<?> updatepanadura2(@PathVariable Long id, @RequestBody Panadura2 panadura2){
        Panadura2 updated = panadura2Service.updatepanadura2(id , panadura2);

        if(updated == null) return ResponseEntity.noContent().build();
        return ResponseEntity.ok(updated);
    }
}
