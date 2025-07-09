package org.elis.autonoleggio.services.def;

import jakarta.servlet.http.HttpServletResponse;
import org.elis.autonoleggio.entities.Noleggio;

public interface PdfService {
    void generaPdf(Noleggio n, HttpServletResponse response) throws Exception;

}
