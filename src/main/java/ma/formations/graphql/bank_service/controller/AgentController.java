package ma.formations.graphql.bank_service.controller;

import jakarta.validation.Valid;
import ma.formations.graphql.bank_service.dto.BankAccountDTO;
import ma.formations.graphql.bank_service.dto.ClientDTO;
import ma.formations.graphql.bank_service.service.IBankAccountService;
import ma.formations.graphql.bank_service.service.IClientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/agent")
@CrossOrigin(origins = "*")
public class AgentController {
    
    @Autowired
    private IClientService clientService;
    
    @Autowired
    private IBankAccountService bankAccountService;
    
    @PostMapping("/clients")
    public ResponseEntity<?> createClient(@Valid @RequestBody ClientDTO clientDTO) {
        try {
            ClientDTO createdClient = clientService.createClient(clientDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdClient);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
    
    @PostMapping("/bank-accounts")
    public ResponseEntity<?> createBankAccount(@Valid @RequestBody BankAccountDTO bankAccountDTO) {
        try {
            BankAccountDTO createdAccount = bankAccountService.createBankAccount(bankAccountDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdAccount);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
    
    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<String> handleAccessDenied() {
        return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body("Vous n'avez pas le droit d'accéder à cette fonctionnalité. Veuillez contacter votre administrateur");
    }
}

