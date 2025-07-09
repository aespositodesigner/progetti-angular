package org.elis.autonoleggio.utilities;

public class PathUtil {

    private static final String UTENTE="/utente";
    private static final String ADMIN="/admin";
    private static final String ALL="/all";
    private static final String LOGGED="/logged";

    private static final String AUTH="/auth";
    private static final String AUTOMOBILE="/automobile";
    private static final String NOLEGGIO="/noleggio";
    private static final String FOTO ="/foto";


    private static final String LOGIN="/login";
    private static final String REGISTRAZIONE="/registra";
    private static final String FIND_ALL="/findAll";
    private static final String AGGIUNGI="/add";
    private static final String MODIFICA="/modify";
    private static final String ELIMINA="/delete";
    private static final String FIND="/find";
    private static final String FIND_DISPONIBILITA="/findDisponibilita";
    private static final String FIND_BY_DATA="/findByData";
    private static final String FATTURA ="/getFattura";


    private static final String LONG_PARAMETER ="/{long}";
    private static final String STRING_PARAMETER ="/{string}";

    //metodi per tutti
    public static final String LOGIN_SERVICE=ALL+AUTH+LOGIN;
    public static final String REGISTRAZIONE_SERVICE=ALL+AUTH+REGISTRAZIONE;
    public static final String FIND_ALL_AUTO_DISPONIBILI=ALL+AUTOMOBILE+FIND_DISPONIBILITA;
    public static final String FIND_DISPONIBILITA_PER_TARGA_E_MESE=ALL+NOLEGGIO+FIND_DISPONIBILITA;

    //metodi per l'utente
    public static final String FIND_AUTO_BY_TARGA_SERVICE =UTENTE+AUTOMOBILE+FIND+ STRING_PARAMETER;
    public static final String AGGIUNGI_NOLEGGIO_SERVICE=UTENTE+NOLEGGIO+AGGIUNGI;
    public static final String GET_NOLEGGIO_BY_ID =UTENTE+NOLEGGIO+FIND+ LONG_PARAMETER;
    public static final String GET_FATTURA=UTENTE+NOLEGGIO+ FATTURA+LONG_PARAMETER;

    //metodi per l'admin
    public static final String AGGIUNGI_AUTO_SERVICE=ADMIN+AUTOMOBILE+AGGIUNGI;
    public static final String MODIFICA_AUTO_SERVICE=ADMIN+AUTOMOBILE+MODIFICA;
    public static final String ELIMINA_AUTO_BY_TARGA_SERVICE =ADMIN+AUTOMOBILE+ELIMINA+ STRING_PARAMETER;
    public static final String FIND_ALL_NOLEGGI_BY_DATA =ADMIN+NOLEGGIO+FIND_BY_DATA;

    public static final String ADD_FOTO_SERVICE =ADMIN+ FOTO +AGGIUNGI;
    public static final String ELIMINA_FOTO_SERVICE =ADMIN+ FOTO +ELIMINA;

    //metodi per tutti gli utenti loggati
    public static final String FIND_ALL_NOLEGGI=LOGGED+NOLEGGIO+FIND_ALL;
    public static final String FIND_ALL_AUTO_SERVICE=LOGGED+AUTOMOBILE+FIND_ALL;
    public static final String MODIFICA_NOLEGGIO_SERVICE=LOGGED+NOLEGGIO+MODIFICA;
    public static final String ELIMINA_NOLEGGIO_BY_ID_SERVICE =LOGGED+NOLEGGIO+ELIMINA+ LONG_PARAMETER;


    //path per la security
    public static final String UTENTE_SECURE=UTENTE+"/**";
    public static final String ADMIN_SECURE=ADMIN+"/**";
    public static final String ALL_SECURE=ALL+"/**";
    public static final String LOGGED_SECURE=LOGGED+"/**";


}
