package com.job.util;


import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.security.SecureRandom;

/**
* AES-GCM helper. Keep only this AESUtil in the project (remove any other AESUtil).
* NOTE: Replace SECRET_KEY with secure key loaded from config/environment in production.
*/
public final class AESUtil {

   private AESUtil() {}

   // 32-byte key for AES-256 (replace this with a value from config)
   private static final byte[] SECRET_KEY = "ReplaceWith32ByteSecretKey0123456".getBytes();

   private static final String AES_ALGO = "AES/GCM/NoPadding";
   private static final int IV_SIZE = 12; // 96 bits
   private static final int TAG_BIT_LENGTH = 128;

   public static byte[] encrypt(byte[] plain) throws Exception {
       SecureRandom random = new SecureRandom();
       byte[] iv = new byte[IV_SIZE];
       random.nextBytes(iv);

       SecretKeySpec keySpec = new SecretKeySpec(SECRET_KEY, "AES");
       Cipher cipher = Cipher.getInstance(AES_ALGO);
       GCMParameterSpec gcm = new GCMParameterSpec(TAG_BIT_LENGTH, iv);
       cipher.init(Cipher.ENCRYPT_MODE, keySpec, gcm);
       byte[] cipherText = cipher.doFinal(plain);

       // prepend IV to cipherText
       byte[] out = new byte[iv.length + cipherText.length];
       System.arraycopy(iv, 0, out, 0, iv.length);
       System.arraycopy(cipherText, 0, out, iv.length, cipherText.length);
       return out;
   }

   public static byte[] decrypt(byte[] ivAndCipher) throws Exception {
       if (ivAndCipher == null || ivAndCipher.length <= IV_SIZE) {
           throw new IllegalArgumentException("Invalid encrypted data");
       }
       byte[] iv = new byte[IV_SIZE];
       System.arraycopy(ivAndCipher, 0, iv, 0, IV_SIZE);
       byte[] cipherText = new byte[ivAndCipher.length - IV_SIZE];
       System.arraycopy(ivAndCipher, IV_SIZE, cipherText, 0, cipherText.length);

       SecretKeySpec keySpec = new SecretKeySpec(SECRET_KEY, "AES");
       Cipher cipher = Cipher.getInstance(AES_ALGO);
       GCMParameterSpec gcm = new GCMParameterSpec(TAG_BIT_LENGTH, iv);
       cipher.init(Cipher.DECRYPT_MODE, keySpec, gcm);
       return cipher.doFinal(cipherText);
   }
}