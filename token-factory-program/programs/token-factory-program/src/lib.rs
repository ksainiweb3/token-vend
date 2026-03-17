use {
    anchor_lang::prelude::*,
    anchor_spl::{
       
        associated_token::AssociatedToken, metadata::{CreateMetadataAccountsV3, Metadata, create_metadata_accounts_v3, mpl_token_metadata::types::DataV2}, 
        token::{self, mint_to, Mint, Token, TokenAccount, MintTo, SetAuthority, Burn, burn},
    }
};

declare_id!("H4vfQHpYwzSpQ8fn3uSEiAFXB4RHUqaEX6k5trp5HoNT");

#[program]
pub mod token_factory {
    use super::*;

    pub fn create_token(ctx:Context<InitToken>, name:String, symbol:String, uri:String, _decimals:u8)->Result<()>{
            let token_mint_key = ctx.accounts.token_mint.key();
            let seeds: &[&[&[u8]]] = &[&[
                    b"token_pda",
                    token_mint_key.as_ref(),
                    &[ctx.bumps.token_pda],
                ]];
            create_metadata_accounts_v3(
                CpiContext::new_with_signer(ctx.accounts.token_metadata_program.to_account_info(), 
                CreateMetadataAccountsV3{
                    metadata:ctx.accounts.token_metadata.to_account_info(),
                    mint:ctx.accounts.token_mint.to_account_info(), 
                    mint_authority:ctx.accounts.token_pda.to_account_info(), 
                    payer:ctx.accounts.user.to_account_info(), 
                    system_program: ctx.accounts.system_program.to_account_info(), 
                    rent: ctx.accounts.rent.to_account_info(), 
                    update_authority: ctx.accounts.user.to_account_info()
            }, seeds), 
            DataV2{
                name, 
                uri, 
               symbol, 
               collection:None, 
               creators:None, 
               seller_fee_basis_points:0, 
               uses:None
            }, true, true, None)?;

            let token_pda = &mut ctx.accounts.token_pda;
            token_pda.creator = ctx.accounts.user.key();
            token_pda.token_mint = ctx.accounts.token_mint.key();
            msg!("Token Created {}", ctx.accounts.token_mint.key());
        Ok(())
    }
    pub fn mint_token(ctx:Context<MintOrBurn>, amount:u64)->Result<()>{
        let token_mint_key = ctx.accounts.token_mint.key();
        let signer_seeds:&[&[&[u8]]]  =  &[&[
            b"token_pda",
            token_mint_key.as_ref(),
            &[ctx.bumps.token_pda
        ]]];
        mint_to(
            CpiContext::new_with_signer(
                ctx.accounts.token_program.to_account_info(), 
                MintTo{
                    authority:ctx.accounts.token_pda.to_account_info(), 
                    mint:ctx.accounts.token_mint.to_account_info(), 
                    to: ctx.accounts.user_ata.to_account_info()
                }, 
                signer_seeds), amount)?;
       Ok(())
    }

    pub fn burn_token(ctx:Context<MintOrBurn>, amount:u64)->Result<()>{
        let token_mint_key = ctx.accounts.token_mint.key();
        let signer_seeds:&[&[&[u8]]]  =  &[&[
            b"token_pda",
            token_mint_key.as_ref(),
            &[ctx.bumps.token_pda
        ]]];
        burn(CpiContext::new_with_signer(
            ctx.accounts.token_program.to_account_info(), 
        Burn { 
            mint: ctx.accounts.token_mint.to_account_info(), 
            from: ctx.accounts.user_ata.to_account_info(), 
            authority: ctx.accounts.user.to_account_info() 
        }, 
            signer_seeds), amount)?;        
        Ok(())
    }
}


#[account]
#[derive(InitSpace)]
pub struct TokenPda{
    pub creator: Pubkey, 
    pub token_mint: Pubkey, 
}

#[derive(Accounts)]
#[instruction(_decimals:u8)]
pub struct InitToken<'info> {
    #[account(mut)]
    pub user : Signer<'info>,   

    #[account(
        init, 
        payer = user,
        mint::decimals = _decimals, 
        mint::authority = token_pda, 

    )]
    pub token_mint: Account<'info, Mint>, 
    #[account(
        init, 
        payer = user, 
        space = 8 + TokenPda::INIT_SPACE, 
        seeds = [b"token_pda", token_mint.key().as_ref()], 
        bump
    )]
    pub token_pda:Account<'info, TokenPda>, 
    /// CHECK : Metadata Account
    #[account(
        mut,
        seeds = [b"metadata", token_metadata_program.key().as_ref(), token_mint.key().as_ref()], 
        bump,
        seeds::program = token_metadata_program.key() 
    )]
    pub token_metadata: UncheckedAccount<'info>,
    pub system_program: Program<'info, System>,
    pub token_program: Program<'info, Token>,
    pub token_metadata_program: Program<'info, Metadata>, 
    pub rent : Sysvar<'info, Rent>

}

#[derive(Accounts)]
pub struct MintOrBurn<'info>{
    #[account(mut)]
    pub user : Signer<'info>, 
    #[account(mut)]
    pub token_mint: Account<'info, Mint>,
    #[account(
        seeds = [b"token_pda", token_mint.key().as_ref()], 
        bump
    )]
    pub token_pda:Account<'info, TokenPda>, 
    #[account(
        init_if_needed, 
        payer = user, 
        associated_token::mint = token_mint, 
        associated_token::authority = user, 
    )]
    pub user_ata : Account<'info, TokenAccount>, 

    pub associated_token_program: Program<'info, AssociatedToken>,
    pub token_program: Program<'info, Token>,
    pub system_program: Program<'info, System>
}

#[error_code]
pub enum CustomError{
    #[msg("Invalid creator")]
    InvalidCreator,
    #[msg("InvalidAuthority")]
    InvalidAuthority,
}