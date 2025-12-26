package ma.formations.graphql.bank_service.service;

import ma.formations.graphql.bank_service.dto.BankAccountDTO;
import ma.formations.graphql.bank_service.dto.DashboardDTO;
import ma.formations.graphql.bank_service.dto.OperationDTO;
import ma.formations.graphql.bank_service.model.BankAccount;
import ma.formations.graphql.bank_service.model.Client;
import ma.formations.graphql.bank_service.repository.BankAccountRepository;
import ma.formations.graphql.bank_service.repository.ClientRepository;
import ma.formations.graphql.bank_service.repository.OperationRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class DashboardService implements IDashboardService {
    
    @Autowired
    private ClientRepository clientRepository;
    
    @Autowired
    private BankAccountRepository bankAccountRepository;
    
    @Autowired
    private OperationRepository operationRepository;
    
    @Autowired
    private ModelMapper modelMapper;
    
    @Override
    public DashboardDTO getDashboard(String username, String rib) {
        Client client = clientRepository.findByUserUsername(username)
                .orElseThrow(() -> new RuntimeException("Client not found"));
        
        List<BankAccount> clientAccounts = bankAccountRepository.findByClientId(client.getId());
        
        if (clientAccounts.isEmpty()) {
            throw new RuntimeException("Aucun compte bancaire trouvé");
        }
        
        BankAccount selectedAccount;
        if (rib != null && !rib.isEmpty()) {
            selectedAccount = bankAccountRepository.findByRib(rib)
                    .orElseThrow(() -> new RuntimeException("Compte bancaire non trouvé"));
            
            // Verify the account belongs to the client
            if (!selectedAccount.getClient().getId().equals(client.getId())) {
                throw new RuntimeException("Ce compte ne vous appartient pas");
            }
        } else {
            // Get the most recently moved account
            selectedAccount = clientAccounts.stream()
                    .max(Comparator.comparing(account -> {
                        var operations = operationRepository.findByBankAccountIdOrderByDateOperationDesc(account.getId());
                        return operations.isEmpty() ? null : operations.get(0).getDateOperation();
                    }, Comparator.nullsLast(Comparator.naturalOrder())))
                    .orElse(clientAccounts.get(0));
        }
        
        // Get last 10 operations
        Pageable pageable = PageRequest.of(0, 10);
        List<OperationDTO> operations = operationRepository
                .findByBankAccountRibOrderByDateOperationDesc(selectedAccount.getRib(), pageable)
                .getContent()
                .stream()
                .map(op -> modelMapper.map(op, OperationDTO.class))
                .collect(Collectors.toList());
        
        List<BankAccountDTO> bankAccounts = clientAccounts.stream()
                .map(account -> modelMapper.map(account, BankAccountDTO.class))
                .collect(Collectors.toList());
        
        return DashboardDTO.builder()
                .rib(selectedAccount.getRib())
                .solde(selectedAccount.getSolde())
                .operations(operations)
                .bankAccounts(bankAccounts)
                .build();
    }
}

