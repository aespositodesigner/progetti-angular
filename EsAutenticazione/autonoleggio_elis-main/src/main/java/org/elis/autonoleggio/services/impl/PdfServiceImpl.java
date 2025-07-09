package org.elis.autonoleggio.services.impl;

import com.itextpdf.text.*;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.servlet.http.HttpServletResponse;
import org.elis.autonoleggio.entities.Automobile;
import org.elis.autonoleggio.entities.Noleggio;
import org.elis.autonoleggio.entities.Utente;
import org.elis.autonoleggio.services.def.PdfService;
import org.elis.autonoleggio.utilities.Utilities;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Locale;

@Service
public class PdfServiceImpl implements PdfService {


    @Override
    public void generaPdf(Noleggio n, HttpServletResponse response) throws Exception {
        response.setContentType("application/pdf");
        String headerKey = "Content-Disposition";
        String nomeFile = "ricevuta_noleggio_" + n.getAutomobile().getMarca() + "_" + n.getAutomobile().getModello() + "_" + n.getDataInizio();
        String headerValue = "attachment; filename=" + nomeFile + ".pdf";
        response.setHeader(headerKey, headerValue);
        Document document = new Document();
        PdfWriter.getInstance(document, response.getOutputStream());
        document.open();
        addMetaData(document, nomeFile);
        addIntestazione(document, n);
        addDatiUtenteEAutomobile(document, n.getUtente(), n.getAutomobile());
        addDatiNoleggio(document, n);

        document.close();


    }

    private void addMetaData(Document document, String title) {
        document.addTitle(title);
        document.addSubject("Fattura");
        document.addKeywords("Elis, AUTO, NOLEGGIO");
        document.addAuthor("Antonio Grillo");
        document.addCreator("Antonio Grillo");
    }


    private void addIntestazione(Document document, Noleggio n) throws DocumentException, IOException {
        PdfPTable table = new PdfPTable(2);
        table.setWidthPercentage(100);
        table.setWidths(new float[]{0.8f, 0.2f});

        PdfPCell cell = new PdfPCell();
        cell.setBorder(0);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setPaddingBottom(20f);

        Paragraph paragraph = new Paragraph("FATTURA #" + n.getId());
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES_BOLD, 30, Font.BOLD, new BaseColor(2, 81, 114)));
        cell.addElement(paragraph);

        paragraph = new Paragraph("** documento valido per il ritiro **");
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES, 10, new BaseColor(2, 81, 114)));
        cell.addElement(paragraph);

        table.addCell(cell);

        String url = getLogoElis();
        Image image = Image.getInstance(url);
        image.setAlignment(Image.ALIGN_RIGHT); // Allinea a destra

        cell = new PdfPCell();
        cell.setBorder(0);
        cell.setPadding(10f);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.addElement(image);
        table.addCell(cell);

        document.add(table);
    }

    private void addDatiUtenteEAutomobile(Document document, Utente u, Automobile a) throws DocumentException {
        PdfPTable table = new PdfPTable(2);
        table.setWidthPercentage(100);

        PdfPCell cell = new PdfPCell();
        cell.setBorder(0);
        Paragraph header = new Paragraph("CLIENTE");
        header.setFont(FontFactory.getFont(FontFactory.TIMES_BOLD, 16, Font.BOLD, BaseColor.BLACK));
        cell.addElement(header);

        Paragraph paragraph = new Paragraph(Utilities.capitalize(u.getNome() + ' ' + u.getCognome()));
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES, 14, BaseColor.BLACK));
        cell.addElement(paragraph);

        paragraph = new Paragraph(u.getUsername().toLowerCase(Locale.ITALIAN));
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES, 14, Font.ITALIC, BaseColor.BLACK));
        cell.addElement(paragraph);

        table.addCell(cell);

        cell = new PdfPCell();
        cell.setBorder(0);
        cell.setPaddingBottom(20);
        header = new Paragraph("AUTOMOBILE");
        header.setFont(FontFactory.getFont(FontFactory.TIMES_BOLD, 16, Font.BOLD, BaseColor.BLACK));
        header.setAlignment(Element.ALIGN_RIGHT);
        header.setSpacingAfter(10f);
        cell.addElement(header);

        Image image = getAutomobile(a);
        System.out.println(image);
        if (image != null) {
            image.setWidthPercentage(50);
            image.setAlignment(Element.ALIGN_RIGHT);
            cell.addElement(image);
        }

        paragraph = new Paragraph(Utilities.capitalize(a.getMarca() + ' ' + a.getModello()));
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES, 14, BaseColor.BLACK));
        paragraph.setAlignment(Element.ALIGN_RIGHT);
        cell.addElement(paragraph);

        paragraph = new Paragraph(a.getTarga().toUpperCase());
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES, 14, Font.ITALIC, BaseColor.BLACK));
        paragraph.setAlignment(Element.ALIGN_RIGHT);
        cell.addElement(paragraph);

        table.addCell(cell);

        document.add(table);
    }

    private void addDatiNoleggio(Document document, Noleggio n) throws DocumentException {
        PdfPTable table = new PdfPTable(3);
        table.setWidthPercentage(100);

        PdfPCell cell = new PdfPCell();

        cell.setBackgroundColor(new BaseColor(2, 81, 114));
        cell.setPaddingBottom(16);
        cell.setPaddingLeft(10);
        Paragraph paragraph = new Paragraph("DATA INIZIO");
        cell = getPdfPCell(table, cell, paragraph);
        paragraph = new Paragraph("DATA FINE");
        cell = getPdfPCell(table, cell, paragraph);
        paragraph = new Paragraph("COSTO UNITARIO");
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES_BOLD, 14, Font.BOLD, BaseColor.WHITE));
        cell.addElement(paragraph);
        table.addCell(cell);

        cell = new PdfPCell();
        cell.setPaddingBottom(16);
        cell.setPaddingLeft(10);
        paragraph = new Paragraph(Utilities.capitalize(n.getDataInizio().format(DateTimeFormatter.ofPattern("EEEE dd MMMM yyyy").withLocale(Locale.ITALIAN))));
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES_BOLD, 13, BaseColor.BLACK));
        cell.addElement(paragraph);
        table.addCell(cell);

        cell = new PdfPCell();
        cell.setPaddingBottom(16);
        cell.setPaddingLeft(10);
        paragraph = new Paragraph(Utilities.capitalize(n.getDataFine().format(DateTimeFormatter.ofPattern("EEEE dd MMMM yyyy").withLocale(Locale.ITALIAN))));
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES_BOLD, 13, BaseColor.BLACK));
        cell.addElement(paragraph);
        table.addCell(cell);

        cell = new PdfPCell();
        cell.setPaddingBottom(16);
        cell.setPaddingLeft(10);
        paragraph = new Paragraph(String.format("%.2f", n.getAutomobile().getPrezzo()) + " €");
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES_BOLD, 13, BaseColor.BLACK));
        cell.addElement(paragraph);
        table.addCell(cell);

        PdfPCell emptyCell = new PdfPCell();
        emptyCell.setBorder(0);
        table.addCell(emptyCell);
        table.addCell(emptyCell);

        cell = new PdfPCell();
        cell.setBorder(0);
        cell.setPaddingTop(40);
        cell.setPaddingBottom(40);
        paragraph = new Paragraph("Totale: " + String.format("%.2f", n.getPrezzo()) + " €");
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES_BOLD, 14, BaseColor.BLACK));
        paragraph.setAlignment(Element.ALIGN_RIGHT);
        cell.addElement(paragraph);
        table.addCell(cell);

        document.add(table);
    }

    private PdfPCell getPdfPCell(PdfPTable table, PdfPCell cell, Paragraph paragraph) {
        paragraph.setFont(FontFactory.getFont(FontFactory.TIMES_BOLD, 14, Font.BOLD, BaseColor.WHITE));
        cell.addElement(paragraph);
        table.addCell(cell);

        cell = new PdfPCell();
        cell.setPaddingBottom(16);
        cell.setPaddingLeft(10);
        cell.setBackgroundColor(new BaseColor(2, 81, 114));
        return cell;
    }

    public String getLogoElis() {
        return "https://www.open-cooperazione.it/Public/Organizzazioni/Loghi/scheda/000550925161209-Associazione-Centro-ELIS.png";
    }

    private Image getAutomobile(Automobile a) {
        String generic = "https://www.laleggepertutti.it/cl_resize/lLLEQgEQAjYjetumjy5fMXANWyJfXZuqJMjplqR-vIk/rs:fill:500:0/g:ce/q:70/aHR0cHM6Ly93d3cubGFsZWdnZXBlcnR1dHRpLml0L3dwLWNvbnRlbnQvdXBsb2Fkcy8yMDE5LzAyL2F1dG9tb2JpbGUtYm9sbG8ucG5n";
        int size = 0;
        if (a.getFotos() == null) a.setFotos(new ArrayList<>());
        while (size < a.getFotos().size()) {
            try {
                return Image.getInstance(a.getFotos().get(size).getPath());
            } catch (Exception e) {
                size++;
            }
        }
        try {
            return Image.getInstance(generic);
        } catch (Exception e) {
            return null;
        }
    }
}
