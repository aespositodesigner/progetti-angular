package org.elis.autonoleggio.services.impl;

import org.elis.autonoleggio.services.def.GestorePasswordService;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

@Service
public class GestorePasswordSeviceImpl implements GestorePasswordService {
    @Override
    public String codificaPassword(String input) {
        String result;
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] encodedHash = digest.digest(input.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexStringBuilder = new StringBuilder();
            for (byte b : encodedHash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexStringBuilder.append('0');
                hexStringBuilder.append(hex);
            }

            result = hexStringBuilder.toString();
        } catch (NoSuchAlgorithmException e) {
            result = input;
        }
        return result;
    }
}
