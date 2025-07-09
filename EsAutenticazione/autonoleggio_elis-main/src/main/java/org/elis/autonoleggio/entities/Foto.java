package org.elis.autonoleggio.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Foto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    @Column(length = 512)
    private String path;
    @ManyToOne
    @JoinColumn(name = "id_automobile",foreignKey = @ForeignKey(name = "FK_FOTO_AUTOMOBILE"))
    private Automobile automobile;
}
