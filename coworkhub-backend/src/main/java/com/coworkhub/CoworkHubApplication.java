package com.coworkhub;

import com.coworkhub.entity.Role;
import com.coworkhub.entity.RoleName;
import com.coworkhub.entity.User;
import com.coworkhub.repository.RoleRepository;
import com.coworkhub.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.HashSet;
import java.util.Set;

@SpringBootApplication
public class CoworkHubApplication {

    public static void main(String[] args) {
        SpringApplication.run(CoworkHubApplication.class, args);
    }

    @Bean
    public CommandLineRunner initAdminUser(
            UserRepository userRepository,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {
            Role userRole = roleRepository.findByName(RoleName.ROLE_USER)
                    .orElseGet(() -> roleRepository.save(Role.builder().name(RoleName.ROLE_USER).build()));

            Role adminRole = roleRepository.findByName(RoleName.ROLE_ADMIN)
                    .orElseGet(() -> roleRepository.save(Role.builder().name(RoleName.ROLE_ADMIN).build()));

            User adminUser = userRepository.findByEmail("admin@alphaspacex.com")
                    .orElseGet(() -> User.builder()
                            .email("admin@alphaspacex.com")
                            .firstName("Admin")
                            .lastName("User")
                            .phone("+919999999999")
                            .active(true)
                            .emailVerified(true)
                            .avatarUrl("https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150")
                            .build());

            // Always ensure valid BCrypt password Admin@123
            adminUser.setPassword(passwordEncoder.encode("Admin@123"));

            Set<Role> roles = new HashSet<>();
            roles.add(userRole);
            roles.add(adminRole);
            adminUser.setRoles(roles);

            userRepository.save(adminUser);
            System.out.println(">>> Verified Admin user credentials: admin@alphaspacex.com / Admin@123 <<<");

            User standardUser = userRepository.findByEmail("user@alphaspacex.com")
                    .orElseGet(() -> User.builder()
                            .email("user@alphaspacex.com")
                            .firstName("John")
                            .lastName("Doe")
                            .phone("+919876543210")
                            .active(true)
                            .emailVerified(true)
                            .avatarUrl("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150")
                            .build());

            standardUser.setPassword(passwordEncoder.encode("User@123"));
            Set<Role> uRoles = new HashSet<>();
            uRoles.add(userRole);
            standardUser.setRoles(uRoles);

            userRepository.save(standardUser);
            System.out.println(">>> Verified User credentials: user@alphaspacex.com / User@123 <<<");
        };
    }
}
