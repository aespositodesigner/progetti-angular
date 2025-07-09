package org.elis.autonoleggio.repositories;

import jakarta.transaction.Transactional;
import org.elis.autonoleggio.entities.Foto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface FotoRepository extends JpaRepository<Foto, Long> {


    @Modifying
    @Transactional
    @Query("delete from Foto f where f.automobile.id= :idAuto")
    void deleteAllByIdAuto(long idAuto);

    @Modifying
    @Transactional
    @Query("delete from Foto f where f.automobile.targa= :targa and f.path = :path")
    void deleteByTargaAndPath(String targa,String path);
}
