# Configurazione per connettersi al DB
Dopo aver scaricato il progetto (o tramite un pull o scaricando lo ZIP, unzippandolo e aprendo il risultato sull'IDE):
1. Aprire il file application-mysql.yml
2. Controllate l'url del datasource a riga 3, se avete mySQL in esecuzione su una porta diversa cambiate l'url
3. Controllate lo username e la password di riga 5 e 6, adattateli in modo che combacino con le vostre credenziali
4. Create il DB da mysql (automobili_v2)
5. Importate il DUMP che trovate nel drive così da avere già 2 utenti (1 admin è un 1 utente) e tutte le automobili (99). 
6. Startate il progetto

# Istruzioni per importare il DUMP
1. Scaricate il dump da OneDrive/Google Drive
2. Aprite il prompt dei comandi o il terminale (in base al sistema operativo del vostro PC, no powershell) e spostatevi nella cartella dove avete il file del dump (tramite il CD)
3. Se non l'avete creato, create il db automobili_v2 (mi raccomando il nome)
4. Importate il dump tramite l'istruzione mysql -u [vostro_username] -p automobili_v2 < dump_autonoleggio.sql
5. Per verificare che tutto sia stato importato correttamente, controllate di avere 2 utenti nella tabella utente, 0 noleggi nella tabella noleggio e 99 automobili nella tabella automobile


# Swagger
Per vedere i servizi disponibili nell'applicativo backend, potete usare la documentazione presente su swagger a cui potete accedere (dopo aver startato il server) tramite l'url http://localhost:8080/autonoleggio/api-guide
