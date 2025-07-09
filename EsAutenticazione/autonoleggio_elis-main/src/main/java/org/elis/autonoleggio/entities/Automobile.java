package org.elis.autonoleggio.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter
public class Automobile implements Comparable<Automobile> {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false)
    private String marca;

    @Column(nullable = false)
    private String modello;

    @Column(unique = true,nullable = false)
    private String targa;

    @Column(nullable = false)
    private double prezzo;

    @OneToMany(mappedBy = "automobile")
    private List<Noleggio> noleggi;

    @OneToMany(mappedBy = "automobile")
    private List<Foto> fotos;



    @Override
    public int compareTo(Automobile o) {
        int compare=marca.compareToIgnoreCase(o.marca);
        if(compare==0)compare=modello.compareToIgnoreCase(o.modello);
        if(compare==0) compare=(int)(prezzo*100-o.prezzo*100);
        return compare;
    }
}
