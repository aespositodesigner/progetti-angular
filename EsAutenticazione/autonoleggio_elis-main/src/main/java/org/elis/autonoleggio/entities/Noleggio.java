package org.elis.autonoleggio.entities;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
public class Noleggio
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false)
    private LocalDate dataInizio;

    @Column(nullable = false)
    private LocalDate dataFine;

    private double prezzo;

    @ManyToOne
    @JoinColumn(name = "id_automobile",foreignKey = @ForeignKey(name = "FK_NOLEGGIO_AUTOMOBILE"))
    private Automobile automobile;

    @ManyToOne
    @JoinColumn(name = "id_utente", nullable = false, foreignKey = @ForeignKey(name = "FK_NOLEGGIO_UTENTE"))
    private Utente utente;


}
