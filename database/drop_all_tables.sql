-- Supprime TOUTES les tables du schema Oracle connecte (ex: Ibrahim).
-- ATTENTION : irreversible. Sauvegardez avant si necessaire.
-- SQL Developer : connectez-vous avec votre utilisateur, ouvrez ce script, Run Script (F5).

SET SERVEROUTPUT ON;

BEGIN
  FOR t IN (SELECT table_name FROM user_tables ORDER BY table_name) LOOP
    EXECUTE IMMEDIATE 'DROP TABLE "' || t.table_name || '" CASCADE CONSTRAINTS PURGE';
    DBMS_OUTPUT.PUT_LINE('Dropped table: ' || t.table_name);
  END LOOP;
END;
/

BEGIN
  FOR s IN (SELECT sequence_name FROM user_sequences ORDER BY sequence_name) LOOP
    EXECUTE IMMEDIATE 'DROP SEQUENCE "' || s.sequence_name || '"';
    DBMS_OUTPUT.PUT_LINE('Dropped sequence: ' || s.sequence_name);
  END LOOP;
END;
/

SELECT COUNT(*) AS tables_restantes FROM user_tables;
SELECT COUNT(*) AS sequences_restantes FROM user_sequences;
