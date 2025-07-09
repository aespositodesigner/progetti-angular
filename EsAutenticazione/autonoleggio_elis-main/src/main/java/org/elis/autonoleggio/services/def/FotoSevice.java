package org.elis.autonoleggio.services.def;

import org.elis.autonoleggio.entities.Automobile;
import org.elis.autonoleggio.entities.Foto;

import java.util.List;

public interface FotoSevice {
    List<Foto> addAll(List<String> foto, Automobile auto);
    void removeAll(long idAuto);
    void add(Foto foto);
    void remove(String path, String targa);

}
