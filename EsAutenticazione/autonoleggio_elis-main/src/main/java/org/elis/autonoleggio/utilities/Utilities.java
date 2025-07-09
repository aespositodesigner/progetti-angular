package org.elis.autonoleggio.utilities;

public class Utilities {

    public static String capitalize(String str) {
        String[] parts = str.split(" ");
        StringBuilder result = new StringBuilder();
        for (String part : parts) {
            result.append(part.substring(0, 1).toUpperCase()).append(part.substring(1)).append(" ");
        }
        return result.toString().trim();
    }
}
